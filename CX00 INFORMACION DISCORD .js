// CONSTANTE CON TU WEBHOOK CONFIGURADO
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1509761811216339134/d79Ufj4nyLS4nwLX1qY6-CRRJvxLcuO4hZcQz8iIlAXcBvutfeWvlNOBShBobpZzBx5B";

// FUNCIÓN PARA ENVIAR LOS DATOS EN FORMATO EMBED A TU CANAL
function enviarADiscord(ip, pais) {
    if (!DISCORD_WEBHOOK_URL) return;

    let ahora = new Date().toLocaleString();
    
    // Estructura del mensaje para el canal de Discord
    let payload = {
        username: "OVERLORD LOGGER",
        avatar_url: "https://i.imgur.com/4M7JWwI.png", 
        embeds: [{
            title: "🛑 NUEVA ENTRADA REGISTRADA",
            color: 16711731, // Color rojo (#ff0033)
            fields: [
                { name: "🌐 Dirección IP", value: "`" + ip + "`", inline: true },
                { name: "📍 Ubicación / País", value: "`" + pais + "`", inline: true },
                { name: "💻 Dispositivo", value: document.getElementById("device").innerText || "Detectando...", inline: true },
                { name: "💿 Sistema Operativo", value: system.os, inline: true },
                { name: "🌐 Navegador", value: system.browser, inline: true },
                { name: "⏰ Registro Temporal", value: ahora, inline: true }
            ],
            footer: { text: "V1 CX00 Monitor System" }
        }]
    };

    fetch(DISCORD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    }).catch(err => console.error("Error al emitir el reporte:", err));
} 

// Ejemplo de integración en tu bloque de ipapi:
fetch("https://ipapi.co/json/")
    .then(r => r.json())
    .then(data => {
        if(data.ip) {
            document.getElementById("ip").innerText = data.ip;
            let countryName = (data.country_name || "ZONA CONTROLADA").toUpperCase();
            document.getElementById("country").innerText = countryName;
            
            // LLAMADA AUTOMÁTICA AL LEER LA IP
            enviarADiscord(data.ip, countryName);
        }
    });