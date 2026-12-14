// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
// #[tauri::command]
// fn greet(name: &str) -> String {
//     format!("Hello, {}! You've been greeted from Rust!", name)
// }

#[tauri::command]
fn process_data(name:String,age: u32)->String{
    format!("Hello {}, you are {} years old. Nex year you will be {}.",name,age,age+1)
}

#[tauri::command]
fn greet(name: String)->String{
    format!("Hello, {}!",name)
}

#[tauri::command]
fn calculate_total(price: f64, quantity: u32) -> f64 {
    price * quantity as f64
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet, process_data,calculate_total])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
