use actix_web::{web, App, HttpResponse, HttpServer, Responder};
use serde::Serialize;
use chrono::Utc;

#[derive(Serialize)]
struct HealthResponse {
    success: bool,
    message: String,
    version: String,
    timestamp: String,
}

#[derive(Serialize)]
struct RootResponse {
    message: String,
}

async fn health() -> impl Responder {
    let response = HealthResponse {
        success: true,
        message: "API is running".to_string(),
        version: "1.0.0".to_string(),
        timestamp: Utc::now().to_rfc3339(),
    };
    HttpResponse::Ok().json(response)
}

async fn root() -> impl Responder {
    let response = RootResponse {
        message: "Rust Server".to_string(),
    };
    HttpResponse::Ok().json(response)
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    println!("Server running on port 3007");
    HttpServer::new(|| {
        App::new()
            .route("/", web::get().to(root))
            .route("/api/v1/health", web::get().to(health))
    })
    .bind("0.0.0.0:3007")?
    .run()
    .await
}
