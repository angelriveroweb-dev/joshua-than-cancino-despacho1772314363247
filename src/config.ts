export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "6b5480c7-5430-4cf2-8fa8-2479df2b2511",
    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
    // External Links
    bookingUrl: "#contact",
    paymentLink: "https://buy.stripe.com/",
    googleMapsReviewUrl: "https://www.google.com/maps/search/?api=1&query=Joshua+Than+Cancino+Despacho+de+abogados+Tuxtla+Gutiérrez",

    // Analytics Webhook Configuration
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    // Dynamic Content (Architecture of Persuasion)
    dynamicContent: {
        city: "Tuxtla Gutiérrez",
        localAnchor: "Boulevard Belisario Domínguez",
        stats: {
            experience: "15+",
            investors: "500+",
            success: "98%"
        },
        specialization: {
            title: "Inversión Extranjera",
            pain: "Incertidumbre Legal",
            ego: "Seguridad Jurídica",
            hook: "Joshua Than Cancino"
        },
        roadmap: [
            { step: "01", title: "Diagnóstico", desc: "Análisis de situación migratoria y corporativa en 24h." },
            { step: "02", title: "Estrategia", desc: "Diseño de ruta legal para aterrizaje seguro de capital." },
            { step: "03", title: "Resolución", desc: "Obtención de residencias y constitución operativa." }
        ]
    },

    // Real Testimonials Data
    testimonials: [
        {
            name: "Gustavo",
            role: "Inversionista (Toronto)",
            text: "Joshua was extremely helpful... saved us from a painful process with our investment property.",
            tags: ["Inversión", "Real Estate"]
        },
        {
            name: "Selin La Rossa",
            role: "Cliente Verificada",
            text: "Si alguien busca un abogado de migración en Tuxtla, definitivamente lo recomiendo.",
            tags: ["Migración", "Confianza"]
        },
        {
            name: "Eyeth Videos",
            role: "Inversionista Real Estate",
            text: "Joshua Than Cancino saved me from two fraudulent real estate purchases.",
            tags: ["Prevención de Fraude"]
        }
    ],

    // Demo User Data
    demoUser: {
        name: "Inversionista",
        email: "contacto@empresa.com",
        whatsapp: "+529613320359"
    },
};