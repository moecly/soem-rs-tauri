use crate::soem::ffi::{
    ec_ALstatuscode2string, ec_find_adapters, ec_state_EC_STATE_ACK, ec_state_EC_STATE_ERROR,
    ec_state_EC_STATE_INIT, ec_state_EC_STATE_NONE, ec_state_EC_STATE_OPERATIONAL,
    ec_state_EC_STATE_SAFE_OP, ecx_close, ecx_config_init, ecx_config_map_group, ecx_configdc,
    ecx_init, ecx_readstate, ecx_receive_processdata, ecx_reconfig_slave, ecx_recover_slave,
    ecx_send_processdata, ecx_statecheck, ecx_writestate, osal_current_time, osal_time_diff,
    osal_usleep, EC_TIMEOUTRET, EC_TIMEOUTSTATE,
};

use super::ffi;
use color_eyre::{eyre::bail, Result};
use serde::{Deserialize, Serialize};
use std::ffi::{c_void, CStr, CString};
use tracing::info;

// ---- 枚举 ----
#[derive(Serialize, Deserialize, Clone, Debug)]
pub enum ALState {
    INIT,
    PREOP,
    SAFEOP,
    OP,
    BOOT,
    ERROR,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
pub enum PdoDirection {
    RxPdo,
    TxPdo,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
pub enum SdoAccess {
    #[serde(rename = "ro")]
    ReadOnly,
    #[serde(rename = "wo")]
    WriteOnly,
    #[serde(rename = "rw")]
    ReadWrite,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
pub enum NodeType {
    Master,
    Slave,
}

// ---- 结构体 ----

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct EcAdapter {
    pub name: String,
    pub desc: String,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct SlaveIdentity {
    pub vendor_id: u32,
    pub product_code: u32,
    pub revision_number: u32,
    pub serial_number: u32,
    pub vendor_name: String,
    pub product_name: String,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct PdoEntry {
    pub index: u16,
    pub sub_index: u8,
    pub name: String,
    pub data_type: String,
    pub bit_length: u8,
    pub value: serde_json::Value,
    pub direction: PdoDirection,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct SdoEntry {
    pub index: u16,
    pub sub_index: u8,
    pub name: String,
    pub data_type: String,
    pub access: SdoAccess,
    pub value: serde_json::Value,
    pub default_value: serde_json::Value,
    pub min_value: i64,
    pub max_value: i64,
    pub description: String,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct PdoGroup {
    pub rx: Vec<PdoEntry>,
    pub tx: Vec<PdoEntry>,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct SlaveDevice {
    pub id: u16,
    pub name: String,
    pub identity: SlaveIdentity,
    pub al_state: ALState,
    pub prev_state: ALState,
    pub configured: bool,
    pub online: bool,
    pub error_code: u32,
    pub pdos: PdoGroup,
    pub sdos: Vec<SdoEntry>,
    pub ports: u8,
    pub input_bytes: u32,
    pub output_bytes: u32,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct TopologyLink {
    pub from: String,
    pub to: String,
    pub port_from: u8,
    pub port_to: u8,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct TopologyNode {
    pub id: String,
    #[serde(rename = "type")]
    pub node_type: NodeType,
    pub label: String,
    pub slave_id: Option<u16>,
    pub ports: u8,
    pub active_ports: Vec<u8>,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct NetworkTopology {
    pub nodes: Vec<TopologyNode>,
    pub links: Vec<TopologyLink>,
    pub is_linear: bool,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct RealtimeDataPoint {
    pub timestamp: u64,
    pub value: f64,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct RealtimeSeries {
    pub slave_id: u16,
    pub entry_name: String,
    pub pdo_index: u16,
    pub sub_index: u8,
    pub unit: String,
    pub data: Vec<RealtimeDataPoint>,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct NetworkStatus {
    pub connected: bool,
    pub interface_name: String,
    pub slave_count: u16,
    pub cycle_time_us: u32,
    pub operational_slaves: u16,
    pub safe_op_slaves: u16,
    pub pre_op_slaves: u16,
    pub init_slaves: u16,
    pub error_slaves: u16,
    pub scan_timestamp: String,
}

#[allow(dead_code)]
pub struct EtherCATMaster {
    context: ffi::ecx_context,
    iface: CString,
    group: u8,
    roundtrip_time: i64,
    map: Vec<u8>,
}

impl Default for EtherCATMaster {
    fn default() -> Self {
        Self::new()
    }
}

impl EtherCATMaster {
    pub fn new() -> Self {
        Self {
            context: unsafe { std::mem::zeroed() },
            iface: CString::new("").unwrap_or_default(),
            group: 0,
            roundtrip_time: 0,
            map: vec![0u8; 4096],
        }
    }

    pub fn open(&mut self, ifname: &str) -> Result<()> {
        let c_ifname = CString::new(ifname)?;
        println!("c_ifname: {:?}", c_ifname);
        self.iface = c_ifname;
        self.fieldbus_start()?;
        let mut min_time = self.roundtrip_time;
        let mut max_time = min_time;
        // for i in 0..=10000 {
        // max_time = self.roundtrip_time;
        // min_time = max_time;
        loop {
            if !self.fieldbus_dump() {
                self.fieldbus_check_state();
            } else if self.roundtrip_time < min_time {
                min_time = self.roundtrip_time;
            } else if self.roundtrip_time > max_time {
                max_time = self.roundtrip_time;
            }
            unsafe {
                osal_usleep(5000);
            }
        }
        /* info!("Roundtrip time (usec): min {} max {}", min_time, max_time);
        self.fieldbus_stop();
        Ok(()) */
    }

    pub fn list_adapters() -> Vec<EcAdapter> {
        let mut result = Vec::new();
        let mut adapters = unsafe { ec_find_adapters() };
        if adapters.is_null() {
            return result;
        }
        while !adapters.is_null() {
            unsafe {
                let adapter = *adapters;
                result.push(EcAdapter {
                    name: CStr::from_ptr(adapter.name.as_ptr())
                        .to_string_lossy()
                        .into_owned(),
                    desc: CStr::from_ptr(adapter.desc.as_ptr())
                        .to_string_lossy()
                        .into_owned(),
                });
                adapters = adapter.next;
            }
        }
        result
    }

    fn fieldbus_start(&mut self) -> Result<bool> {
        info!("Initializing SOEM on '{:?}'... ", self.iface);
        info!("{:?} {:?}", self.iface, self.iface.as_ptr());
        if unsafe { ecx_init(&mut self.context, self.iface.as_ptr()) } <= 0 {
            bail!("no socket connection");
        }
        info!("done\n");
        info!("Finding autoconfig slaves... ");

        if unsafe { ecx_config_init(&mut self.context) } <= 0 {
            bail!("no slaves found\n");
        }

        info!("{} slaves found", self.context.slavecount);
        info!("Sequential mapping of I/O... ");

        unsafe {
            ecx_config_map_group(
                &mut self.context,
                self.map.as_mut_ptr() as *mut c_void,
                self.group,
            );
        }

        let grp = self.context.grouplist[self.group as usize];
        info!(
            "mapped {}O+{}I bytes from {} segments",
            grp.Obytes, grp.Ibytes, grp.nsegments
        );

        if grp.nsegments > 1 {
            for i in 0..grp.nsegments {
                info!("{}", grp.IOsegment[i as usize]);
            }
        }

        info!("Configuring distributed clock... ");
        unsafe {
            ecx_configdc(&mut self.context);
        }
        info!("done\n");

        info!("Waiting for all slaves in safe operational... ");
        unsafe {
            ecx_statecheck(
                &mut self.context,
                0,
                ec_state_EC_STATE_SAFE_OP as u16,
                (EC_TIMEOUTSTATE * 4) as i32,
            );
        }
        info!("done\n");

        info!("Send a roundtrip to make outputs in slaves happy... ");
        self.fieldbus_roundtrip();
        info!("done\n");

        info!("Setting operational state..");
        let mut slave = self.context.slavelist[0];
        slave.state = ec_state_EC_STATE_OPERATIONAL as u16;
        unsafe {
            ecx_writestate(&mut self.context, 0);
        }

        for _ in 0..10 {
            self.fieldbus_roundtrip();
            unsafe {
                ecx_statecheck(
                    &mut self.context,
                    0,
                    ec_state_EC_STATE_OPERATIONAL as u16,
                    (EC_TIMEOUTSTATE / 10) as i32,
                );
            }
            if slave.state == ec_state_EC_STATE_OPERATIONAL as u16 {
                info!(" all slaves are now operational\n");
                return Ok(true);
            }
        }

        info!(" failed,");
        unsafe {
            ecx_readstate(&mut self.context);
        }

        for i in 1..=self.context.slavecount {
            slave = self.context.slavelist[i as usize];
            if slave.state != ec_state_EC_STATE_OPERATIONAL as u16 {
                info!(
                    " slave {} is 0x{:04X} (AL-status=0x{:04X} {:?})",
                    i,
                    slave.state,
                    slave.ALstatuscode,
                    unsafe { ec_ALstatuscode2string(slave.ALstatuscode) }
                );
            }
        }

        Ok(false)
    }

    fn fieldbus_roundtrip(&mut self) -> i32 {
        let mut start = unsafe { osal_current_time() };
        unsafe {
            ecx_send_processdata(&mut self.context);
        }
        let wkc = unsafe { ecx_receive_processdata(&mut self.context, EC_TIMEOUTRET as i32) };
        let mut end = unsafe { osal_current_time() };
        let mut diff = unsafe { std::mem::zeroed() };
        unsafe {
            osal_time_diff(&mut start, &mut end, &mut diff);
        }
        self.roundtrip_time = diff.tv_sec * 1000000 + diff.tv_nsec / 1000;
        wkc
    }

    fn fieldbus_dump(&mut self) -> bool {
        let wkc = self.fieldbus_roundtrip();
        let grp = self.context.grouplist[self.group as usize];
        let expected_wkc = grp.outputsWKC * 2 + grp.inputsWKC;
        info!("{} usec  WKC {}", self.roundtrip_time, wkc);
        if wkc < expected_wkc as i32 {
            info!(" wrong (expected {})", expected_wkc);
            return false;
        }
        info!("  T: {}", self.context.DCtime);
        true
    }

    fn fieldbus_check_state(&mut self) {
        let mut grp = self.context.grouplist[self.group as usize];
        grp.docheckstate = false as u8;
        unsafe { ecx_readstate(&mut self.context) };
        for i in 0..=self.context.slavecount {
            let mut slave = self.context.slavelist[i as usize];
            if slave.group != self.group {
            } else if slave.state != ec_state_EC_STATE_OPERATIONAL as u16 {
                grp.docheckstate = true as u8;
                if slave.state == (ec_state_EC_STATE_SAFE_OP + ec_state_EC_STATE_ERROR) as u16 {
                    info!("* Slave {} is in SAFE_OP+ERROR, attempting ACK\n", i);
                    slave.state = (ec_state_EC_STATE_SAFE_OP + ec_state_EC_STATE_ACK) as u16;
                    unsafe {
                        ecx_writestate(&mut self.context, i as u16);
                    }
                } else if slave.state == ec_state_EC_STATE_SAFE_OP as u16 {
                    info!("* Slave {} is in SAFE_OP, change to OPERATIONAL", i);
                    slave.state = ec_state_EC_STATE_OPERATIONAL as u16;
                    unsafe {
                        ecx_writestate(&mut self.context, i as u16);
                    }
                } else if slave.state >= ec_state_EC_STATE_NONE as u16 {
                    if unsafe {
                        ecx_reconfig_slave(&mut self.context, i as u16, EC_TIMEOUTRET as i32)
                    } > 0
                    {
                        slave.islost = false as u8;
                        info!("* Slave {} reconfigured", i);
                    }
                } else if slave.islost == 0 {
                    unsafe {
                        ecx_statecheck(
                            &mut self.context,
                            i as u16,
                            ec_state_EC_STATE_OPERATIONAL as u16,
                            EC_TIMEOUTRET as i32,
                        );
                        if slave.state == ec_state_EC_STATE_NONE as u16 {
                            slave.islost = true as u8;
                            info!("* Slave {} lost", i);
                        }
                    }
                }
            } else if slave.islost == 0 {
                if slave.state != ec_state_EC_STATE_NONE as u16 {
                    slave.islost = false as u8;
                    info!("* Slave {} found", i);
                } else if unsafe {
                    ecx_recover_slave(&mut self.context, i as u16, EC_TIMEOUTRET as i32)
                } > 0
                {
                    slave.islost = true as u8;
                    info!("* Slave {} recovered", i);
                }
            }
            let _ = slave.islost;
        }

        if grp.docheckstate == 0 {
            info!("All slaves resumed OPERATIONAL\n");
        }
    }

    #[expect(dead_code)]
    fn fieldbus_stop(&mut self) {
        info!("Requesting init state on all slaves... ");
        let mut slave = self.context.slavelist[0];
        slave.state = ec_state_EC_STATE_INIT as u16;
        let _ = slave.state;
        unsafe {
            ecx_writestate(&mut self.context, 0);
        }
        info!("done");
        info!("Close socket... ");
        unsafe {
            ecx_close(&mut self.context);
        }
        info!("done\n");
    }
}
