use std::env;
use std::path::PathBuf;

fn main() {
    tauri_build::build();
    let soem_dir = PathBuf::from("c-deps/soem");

    // 告诉链接器去哪找 libsoem.a
    println!(
        "cargo:rustc-link-search=native={}",
        soem_dir.join("lib/linux").display()
    );
    println!("cargo:rustc-link-lib=static=soem");

    let platform_dir = match env::var("CARGO_CFG_TARGET_OS").unwrap().as_str() {
        "linux" => "linux",
        "windows" => "win32",
        "macos" => "macosx",
        _ => panic!("Unsupported platform"),
    };

    // 用 bindgen 从头文件生成 Rust 绑定
    let headers = soem_dir.join("include/wrapper.h");
    // 如果有其他头文件也加进来

    let bindings = bindgen::Builder::default()
        .header(headers.to_str().unwrap())
        .clang_arg(format!("-I{}", soem_dir.join("include").display()))
        .clang_arg(format!("-I{}", soem_dir.join("include/osal").display()))
        .clang_arg(format!("-I{}", soem_dir.join("include/oshw").display()))
        .clang_arg(format!(
            "-I{}",
            soem_dir
                .join(format!("include/osal/{platform_dir}"))
                .display()
        ))
        .clang_arg(format!(
            "-I{}",
            soem_dir
                .join(format!("include/oshw/{platform_dir}"))
                .display()
        ))
        .parse_callbacks(Box::new(bindgen::CargoCallbacks::new()))
        .generate()
        .expect("Unable to generate bindings");

    let out_path = PathBuf::from(env::var("OUT_DIR").unwrap());
    bindings
        .write_to_file(out_path.join("soem_bindings.rs"))
        .expect("Couldn't write bindings!");
}
