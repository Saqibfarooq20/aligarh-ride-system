// IMPORT IMAGES
import elephant from "./assets/images/logo.jpg";

const logotext = "Aligarh ride system";

const meta = {
    title: "Aligarh Ride System",
    description: "WhatsApp based booking system for Aligarh city commuters.",
};

const introdata = {
    title: "Aligarh Ride System",
    animated: {
        first: "Fast booking system",
        second: "WhatsApp based ride request",
        third: "Local drivers across Aligarh",
    },
    description:
        "Book your rickshaw or auto instantly through WhatsApp. Easy, fast and reliable ride booking for Aligarh city.",
    
    // 🔥 Elephant image added here
    your_img_url: elephant,
};

const dataabout = {
    title: "About our service",
    aboutme:
        "Aligarh Ride System helps customers instantly book a ride through WhatsApp. Drivers get the location directly and confirm the ride. No app, no signup – simple and fast.",
};

const worktimeline = [
    {
        jobtitle: "Service Launched",
        where: "Aligarh",
        date: "2025",
    },
    {
        jobtitle: "Driver onboarding",
        where: "City areas",
        date: "2024",
    },
];

const skills = [
    { name: "Fast Booking", value: 95 },
    { name: "Local Drivers", value: 90 },
    { name: "Low Cost Rides", value: 85 },
    { name: "WhatsApp Based", value: 100 },
];

const services = [
    {
        title: "WhatsApp Booking",
        description:
            "Send pickup and drop location and get instant driver confirmation.",
    },
    {
        title: "Local Routes",
        description:
            "Drivers with expert knowledge of Aligarh routes and traffic spots.",
    },
    {
        title: "Affordable Rides",
        description:
            "Transparent pricing with per-km rate and base fare system.",
    },
];

const dataportfolio = [
    {
        img: elephant,  
        description: "Elephant demo image from local assets folder.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/300",
        description: "Ride booking design concept.",
        link: "#",
    },
    {
        img: "https://picsum.photos/400/600",
        description: "Driver accept/decline screen concept.",
        link: "#",
    },
];

const contactConfig = {
    YOUR_EMAIL: "saqibvctm9@gmail.com",
    YOUR_FONE: "+91 8630490372",
    description:
        "For driver onboarding, customer support or partnership queries, feel free to reach out.",
    
    // For EmailJS
    YOUR_SERVICE_ID: "service_id",
    YOUR_TEMPLATE_ID: "template_id",
    YOUR_USER_ID: "user_id",
};

const socialprofils = {
    github: "https://github.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
};

export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};
