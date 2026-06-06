// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod soem;

fn main() {
    soem_rs_tauri_lib::run()
}
