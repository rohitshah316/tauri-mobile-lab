fn main(){
    let name="Alex";
    let age=21;

    println!("Name: {}",name);
    println!("Age: {}",age);
}


// pub fn practice_rust(){
//     let name: String= String::from("Alex");
//     let mut age: i32= 20;

//     age =21;

//     println!("Name: {}",name);
//     println!("Age: {}",age);

//     let message=greet(&name);

//     println!("{}",message);
// }

// fn greet(name: &str)->String{
//     format!("Hello, {}! Welcome to rust.",name)
// }




pub fn practice_borrowing() {
    let name = String::from("Alex");
    let mut age = 20;

    let message = greet_user(&name);
    println!("{}", message);

    increase_age(&mut age);
    println!("Age: {}", age);
}

fn greet_user(name: &str) -> String {
    format!("Hello, {}!", name)
}

fn increase_age(age: &mut i32) {
    *age += 1;
}
