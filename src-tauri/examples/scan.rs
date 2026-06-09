use color_eyre::eyre::Result;
use soem_rs_tauri_lib::soem::master::EtherCATMaster;
use tracing::info;
use tracing_subscriber::{fmt, EnvFilter};

fn main() -> Result<()> {
    color_eyre::install()?;
    fmt()
        .with_env_filter(EnvFilter::try_from_default_env().unwrap_or("info".into()))
        .with_file(true)
        .with_line_number(true)
        .init();

    let adapters = EtherCATMaster::find_adapters();
    if adapters.is_empty() {
        info!("adapters is empty");
    } else {
        adapters.iter().for_each(|a| {
            info!("adapter: name: {}, desc: {}", a.name, a.desc);
        });
    }
    let mut master = EtherCATMaster::new();
    master.open("eno1")?;
    Ok(())
}
