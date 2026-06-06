/*
 * This software is dual-licensed under GPLv3 and a commercial
 * license. See the file LICENSE.md distributed with this software for
 * full license information.
 */

/** \file
 * \brief
 * Build options for SOEM
 */

#ifndef _ec_options_
#define _ec_options_

#ifdef __cplusplus
extern "C" {
#endif

#define EC_BUFSIZE (1514)
#define EC_MAXBUF (3)
#define EC_MAXEEPBITMAP (256)
#define EC_MAXEEPBUF (1024)
#define EC_LOGGROUPOFFSET (16)
#define EC_MAXELIST (64)
#define EC_MAXNAME (41)
#define EC_MAXSLAVE (200)
#define EC_MAXGROUP (2)
#define EC_MAXIOSEGMENTS (64)
#define EC_MAXMBX (1486)
#define EC_MBXPOOLSIZE (16)
#define EC_MAXEEPDO (256)
#define EC_MAXSM (8)
#define EC_MAXFMMU (4)
#define EC_MAXLEN_ADAPTERNAME (128)
#define EC_MAX_MAPT (8)
#define EC_MAXODLIST (1024)
#define EC_MAXOELIST (1024)
#define EC_SOE_MAXNAME (64)
#define EC_SOE_MAXMAPPING (128)
#define EC_TIMEOUTRET (200000)
#define EC_TIMEOUTRET3 (2000000)
#define EC_TIMEOUTSAFE (50000)
#define EC_TIMEOUTEEP (20000)
#define EC_TIMEOUTTXM (50000)
#define EC_TIMEOUTRXM (50000)
#define EC_TIMEOUTSTATE (2000000)
#define EC_DEFAULTRETRIES (3)
#define EC_PRIMARY_MAC_ARRAY {0x00, 0x00, 0x00, 0x00, 0x00, 0x00}
#define EC_SECONDARY_MAC_ARRAY {0x00, 0x00, 0x00, 0x00, 0x00, 0x00}

#ifdef __cplusplus
}
#endif

#endif
