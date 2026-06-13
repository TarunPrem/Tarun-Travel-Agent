import { Trip, UserProfile, ChaosReport } from '../types';

export const STATIC_STRUCTURED_RECOVERY_PLANS: Record<any, any> = {
  flight_delayed: {
    immediateActions: [
      { title: "Query Carrier Lounge Access", desc: "For delays >2 hrs, request airline lounge vouchers or priority seating support.", relativeTime: "T+10 mins" },
      { title: "Notify Shibuya Hotel of Late Arrival", desc: "Prevent late check-in cancellation by sending your updated arrival itinerary.", relativeTime: "T+20 mins" },
      { title: "Register Delay with Allianz Insurer", desc: "Open an online claim file to activate your $150 Flight Delay Allowance.", relativeTime: "T+40 mins" }
    ],
    emergencyContacts: [
      { name: "JAL Ground OperationsDesk", info: "+81-3-5756-3111", type: "Carrier Desk" },
      { name: "Allianz Global Assist Hotline", info: "+1-800-284-8300 (Policy: AZ-94012-WW)", type: "Insurer Assistance" }
    ],
    budgetImpact: {
      items: [
        { expense: "Airport Meal Allowance", cost: 45, isCovered: true, notes: "Covered by airline voucher" },
        { expense: "Lounge Day Pass", cost: 59, isCovered: true, notes: "Allianz Travel Policy AZ-94012-WW" }
      ],
      totalExpectedCost: 104,
      estimatedReimbursement: 104
    },
    alternateActivities: [
      { title: "Haneda Airport Edo Market Explorer", desc: "Visit traditional woodcarvings and vintage miniature shops on the 4th floor." },
      { title: "Capsule Rest Station", desc: "Book a premium soundproof cabin at Haneda Royal Park Transit Lounge." }
    ],
    safetyRecommendations: [
      { hazard: "Gate Drift & Miscommunication", advice: "Ensure flight tracker notifications are set to live. Gate assignments frequently swap on long delays." }
    ],
    timeline: [
      { time: "12:45 PM", stage: "Disruption Noted", action: "Flight Delayed 3 hours due to air traffic control congestion.", iconType: "alert" },
      { time: "01:10 PM", stage: "Mitigation", action: "WanderWise auto-notified Shibuya Tokyo Hotel of late landing.", iconType: "check" },
      { time: "02:00 PM", stage: "Lounge Access", action: "Entered Sakura Business Lounge using integrated boarding pass.", iconType: "phone" }
    ]
  },
  flight_cancelled: {
    immediateActions: [
      { title: "Rebook Adjacent Flight Instantly", desc: "Log into the Carrier App immediately or queue at Gate Customer Service to hold the next seat.", relativeTime: "T+5 mins" },
      { title: "Request Carrier Accommodation Voucher", desc: "Ask the service desk for complimentary overnight hotel and dinner vouchers.", relativeTime: "T+15 mins" },
      { title: "Lodge EU261 / DOT Compensation Demand", desc: "Formulate a legal claim for up to $650 USD in systemic cash penalties.", relativeTime: "T+30 mins" }
    ],
    emergencyContacts: [
      { name: "Japan Airlines Priority line", info: "+1-800-525-3663", type: "Carrier Direct" },
      { name: "WanderWise Claims Office", info: "automated-demands@wanderwise.ai", type: "Legal Desk" }
    ],
    budgetImpact: {
      items: [
        { expense: "Emergency Airport Hotel Night", cost: 180, isCovered: true, notes: "Airline voucher issued / Allianz fallback" },
        { expense: "Substitute Flight Rebooking Fee", cost: 0, isCovered: true, notes: "Waived under carrier disruption rules" }
      ],
      totalExpectedCost: 180,
      estimatedReimbursement: 180
    },
    alternateActivities: [
      { title: "Airport Transit Sightseeing", desc: "Take a complimentary short bus tour to local shrines if layover is >6 hours." },
      { title: "Digital Work Pod", desc: "Reserve a secure soundproof zoom cabin in Terminal 3." }
    ],
    safetyRecommendations: [
      { hazard: "Luggage Orphanage", advice: "Airline must track and deliver checked files. Confirm with gate crew whether bags will be held or returned landside." }
    ],
    timeline: [
      { time: "12:15 PM", stage: "Disruption Noted", action: "Flight cancelled due to mechanical failure on inbound equipment.", iconType: "alert" },
      { time: "12:35 PM", stage: "Rebooking Process", action: "Successfully held seat on flight JL-005 departing tomorrow morning.", iconType: "check" },
      { time: "01:21 PM", stage: "Hotel Voucher", action: "Obtained complimentary voucher for Haneda Excel Hotel Tokyu.", iconType: "luggage" }
    ]
  },
  missed_train: {
    immediateActions: [
      { title: "Activate JR Rail Pass Revalidation", desc: "Head directly to the JR Midori-no-Madoguchi (Ticket Office) to swap the missed seat reservation for the next Shinkansen.", relativeTime: "T+5 mins" },
      { title: "Register Missed Connection with SmartEX", desc: "If purchased digitally, cancel or modify the train time slot on your mobile device.", relativeTime: "T+10 mins" }
    ],
    emergencyContacts: [
      { name: "JR East Information Line", info: "+81-50-2016-1603", type: "Rail Agency" },
      { name: "Cerulean Tokyo Concierge Desk", info: "+81-3-3476-3000", type: "Stay Assistance" }
    ],
    budgetImpact: {
      items: [
        { expense: "Unreserved Shinkansen Seat Fee", cost: 45, isCovered: false, notes: "Paid out-of-pocket, keep for insurance appeal" }
      ],
      totalExpectedCost: 45,
      estimatedReimbursement: 0
    },
    alternateActivities: [
      { title: "Eki BENTO Tasting", desc: "Explore the station's high-quality gourmet meal boxes before boarding the next carriage." },
      { title: "Station Art Gallery", desc: "Visit Tokyo Station's underground gallery showcasing contemporary local prints." }
    ],
    safetyRecommendations: [
      { hazard: "Unreserved Standing Commute", advice: "If boarding an unreserved (Jiyuseki) car, stand at the front lines 15 mins early to secure a seat." }
    ],
    timeline: [
      { time: "10:15 AM", stage: "Disruption Noted", action: "Missed the Tokyo-to-Kyoto Bullet Train by 3 minutes due to subway transfer lag.", iconType: "alert" },
      { time: "10:25 AM", stage: "Midori Swap", action: "Replaced reservation with an unreserved seat on the 10:48 AM Nozomi Super Express.", iconType: "check" }
    ]
  },
  lost_luggage: {
    immediateActions: [
      { title: "File PIR (Property Irregularity Report)", desc: "Navigate to the luggage desk before exiting Customs. Keep PIR receipt code *TYOJL94821*.", relativeTime: "T+10 mins" },
      { title: "Secure Essential Spend Approval", desc: "Confirm policy AZ-94012-WW limits with Allianz to authorize buying hygiene goods and temporary clothes.", relativeTime: "T+30 mins" },
      { title: "Notify Shibuya Hotel Concierge", desc: "Instruct the hotel concierge to register, sign for, and store your bags when the airline courier delivers them.", relativeTime: "T+1 hour" }
    ],
    emergencyContacts: [
      { name: "JAL Baggage Haneda Desk", info: "+81-3-5757-8111 (Reference: TYOJL94821)", type: "Baggage Office" },
      { name: "Allianz Smart Claims Line", info: "+1-800-ALLIANZ", type: "Insurer Assistance" }
    ],
    budgetImpact: {
      items: [
        { expense: "Emergency Toiletries & Hygiene Kit", cost: 80, isCovered: true, notes: "Allianz approved" },
        { expense: "Professional Shibuya Apparel", cost: 180, isCovered: true, notes: "Refundable under delayed luggage provisions" }
      ],
      totalExpectedCost: 260,
      estimatedReimbursement: 260
    },
    alternateActivities: [
      { title: "Shibuya Fashion Scan", desc: "Purchase minimalist apparel at Shibuya Loft or Uniqlo Global Flagship while waiting." },
      { title: "Relax at Traditional Onsen", desc: "Decompress at Tokyo Somei Onsen while your belongings are tracked." }
    ],
    safetyRecommendations: [
      { hazard: "Electronics In Baggage", advice: "Never pack lithium batteries, valuable computers, passport sheets, or custom medicine in checked travel cargo." }
    ],
    timeline: [
      { time: "09:00 AM", stage: "Disruption Noted", action: "Luggage carousel empty. Suitcase marked as failed to transfer in Haneda.", iconType: "alert" },
      { time: "09:30 AM", stage: "PIR Lodged", action: "Registered PIR report and acquired global lookup code TYOJL94821.", iconType: "check" },
      { time: "10:15 AM", stage: "Hotel Sync", action: "Notified Shibuya hotel to expect baggage delivery within 24 hours.", iconType: "luggage" }
    ]
  },
  bad_weather: {
    immediateActions: [
      { title: "Check Regional Flood & Wind Advisories", desc: "Consult Japan Meteorological Agency (jma.go.jp) to verify rail status.", relativeTime: "T+10 mins" },
      { title: "Draft Hotel Extension Request", desc: "Secure another night at Shibuya Stay if Bullet trains or regional flights suspend.", relativeTime: "T+30 mins" }
    ],
    emergencyContacts: [
      { name: "Japan Tourism Safety Hotline", info: "+81-50-3816-2720", type: "Emergency Services" },
      { name: "Tokyo Disaster Readiness Bureau", info: "disaster-info@metro.tokyo.jp", type: "Agency Coordinator" }
    ],
    budgetImpact: {
      items: [
        { expense: "Contingency Extension Night", cost: 150, isCovered: true, notes: "Allianz Hurricane Policy coverage applicable" }
      ],
      totalExpectedCost: 150,
      estimatedReimbursement: 150
    },
    alternateActivities: [
      { title: "Shibuya Underground Shopping", desc: "Explore miles of covered malls completely isolated from strong rain gusts." },
      { title: "Meiji Shrine Rainy Walk", desc: "Take outstanding storm photographs inside Kyoto/Tokyo forests with premium umbrellas." }
    ],
    safetyRecommendations: [
      { hazard: "Localised Flooding / Flying debris", advice: "Avoid crossing small rivers, hillsides prone to rockfall, or walking directly near unstable skyscrapers." }
    ],
    timeline: [
      { time: "08:00 AM", stage: "Disruption Noted", action: "Typhoon meteorological warning issued. Shinkansen speeds reduced is likely.", iconType: "alert" },
      { time: "09:10 AM", stage: "Reroute Safety", action: "Acquired emergency rain gear and verified indoor museum options.", iconType: "check" }
    ]
  },
  lost_wallet: {
    immediateActions: [
      { title: "Deactivate Financial Credit Files", desc: "Open your mobile banking app to instantly lock or freeze all compromised debit and credit cards.", relativeTime: "T+5 mins" },
      { title: "Set Up Mobile Wallet Emergency Cash", desc: "Generate a digital proxy credit card inside Apple Pay/Google Pay, or wire emergency cash via Western Union.", relativeTime: "T+15 mins" },
      { title: "File Police Lost Property Report", desc: "Visit the closest Shibuya police box (Koban) to acquire an official loss certificate for insurance claims.", relativeTime: "T+40 mins" }
    ],
    emergencyContacts: [
      { name: "Chase Lost Card Services", info: "+1-800-432-3117", type: "Bank Security" },
      { name: "Shibuya Police Headquarters", info: "+81-3-3416-0110", type: "Local Police" }
    ],
    budgetImpact: {
      items: [
        { expense: "Emergency Cash Wire Fee", cost: 25, isCovered: true, notes: "Waived under insurance premium benefits" },
        { expense: "Lost ID Reissue Premium", cost: 50, isCovered: false, notes: "Out of pocket expense" }
      ],
      totalExpectedCost: 75,
      estimatedReimbursement: 25
    },
    alternateActivities: [
      { title: "Free Shibuya Garden Tour", desc: "Visit Shibuya Sky observation park without physical checkouts by loading digital tickets." },
      { title: "Traditional Soba Dining", desc: "Eat at electronic vending noodle bars which accept modern touch payments." }
    ],
    safetyRecommendations: [
      { hazard: "Fraudulent Debit Attempts", advice: "Check live bank statement streams every 2 hours. Report any unrecorded transactions immediately." }
    ],
    timeline: [
      { time: "03:30 PM", stage: "Disruption Noted", action: "Wallet missing after visiting busy Shibuya crossing lanes.", iconType: "alert" },
      { time: "03:40 PM", stage: "Bank Lock-down", action: "Locked Chase Sapphire and Amex cards via mobile apps.", iconType: "check" },
      { time: "04:10 PM", stage: "Police Koban", action: "Filed report at Hachiko Police Box; acquired recovery receipt #6641A3.", iconType: "phone" }
    ]
  },
  medical_emergency: {
    immediateActions: [
      { title: "Locate Tourist-Friendly Clinic", desc: "Go to Tokyo International Clinic or St. Luke's Specialist Wing which feature native English translators.", relativeTime: "T+10 mins" },
      { title: "Contact Insurance Pre-Approval Desk", desc: "Establish insurer direct-billing to avoid paying thousands of dollars out-of-pocket.", relativeTime: "T+20 mins" }
    ],
    emergencyContacts: [
      { name: "Japan Medical Call-Center", info: "+81-3-5285-8181", type: "Translation Support" },
      { name: "Allianz SOS Medi-Link", info: "+1-800-334-7525", type: "Insurer Guarantee" }
    ],
    budgetImpact: {
      items: [
        { expense: "Emergency Clinic Consult", cost: 120, isCovered: true, notes: "Direct billing guaranteed by Allianz AZ-94012" },
        { expense: "Prescription Antibiotics", cost: 45, isCovered: true, notes: "Claimable with doctor certificate" }
      ],
      totalExpectedCost: 165,
      estimatedReimbursement: 165
    },
    alternateActivities: [
      { title: "Shinjuku Gyoen Wellness Relax", desc: "Spend a calm evening resting near peaceful ponds to speed up recovery." },
      { title: "Traditional Japanese Tea Service", desc: "Experience natural green tea compounds with stomach-soothing local cookies." }
    ],
    safetyRecommendations: [
      { hazard: "Language Barrier in Medication", advice: "Always take a photo of compound lists. Use Google Translate on pharmacy drug labels before ingestion." }
    ],
    timeline: [
      { time: "01:00 PM", stage: "Disruption Noted", action: "Developed acute food-borne stomach distress and low grade fever.", iconType: "alert" },
      { time: "01:20 PM", stage: "Insurer Approval", action: "Acquired guarantee of payment letter from Allianz Claims.", iconType: "check" },
      { time: "02:15 PM", stage: "Doctor Visit", action: "Consulted doctor at Tokyo Care Clinic; received premium prescriptions.", iconType: "phone" }
    ]
  },
  scam_suspected: {
    immediateActions: [
      { title: "Verify Local Commercial Regulations", desc: "Avoid paying arbitrary non-regulatory cover charges or inflated street-host bar prices.", relativeTime: "T+5 mins" },
      { title: "Walk to Lit Public Area Immediately", desc: "Safely disengage from aggressive merchant representatives by stepping into highly lit subways or convenience stores.", relativeTime: "T+10 mins" },
      { title: "Initiate Chargeback Dispute Draft", desc: "Take a photo of the receipt and write down details to lodge a bank card-fraud protection chargeback.", relativeTime: "T+25 mins" }
    ],
    emergencyContacts: [
      { name: "National Consumer Affairs Japan", info: "+81-3-3446-1623", type: "Legal Consumer Desk" },
      { name: "English Police Consultation Line", info: "+81-3-3501-0110", type: "Tourist Help Desk" }
    ],
    budgetImpact: {
      items: [
        { expense: "Overcharged Cab or Bar Fee", cost: 120, isCovered: true, notes: "Chargeback filed under Visa 'forced transaction' protection" }
      ],
      totalExpectedCost: 120,
      estimatedReimbursement: 120
    },
    alternateActivities: [
      { title: "Official Registered Tour Pivot", desc: "Swap street suggestions for highly-rated official Viator or JR travel operations." },
      { title: "Certified Matcha Masterclass", desc: "Learn traditional whisking in a highly protected official venue." }
    ],
    safetyRecommendations: [
      { hazard: "Under-cover Street Touts", advice: "Never follow street hosts or friendly 'free guide' operators promising low prices inside hidden upper-floor Shibuya bars." }
    ],
    timeline: [
      { time: "09:12 PM", stage: "Disruption Noted", action: "Cab meter jumped 4x suddenly on Shibuya outer ring highway.", iconType: "alert" },
      { time: "09:22 PM", stage: "Settle safely", action: "Paid safely inside the cab, took a photo of the official driver license plate.", iconType: "check" },
      { time: "09:35 PM", stage: "File Dispute", action: "WanderWise generated bank chargeback dispute guidelines and logged evidence.", iconType: "phone" }
    ]
  }
};

export const INITIAL_PROFILE: UserProfile = {
  name: "Alexander Mercer",
  email: "alex.mercer@innovate.co",
  frequentFlyerNo: "NH4819409",
  passportCountry: "United States",
  insuranceName: "Allianz Global Elite",
  insurancePolicyNo: "AZ-94012-WW",
  emergencyContactName: "Brooke Mercer",
  emergencyContactPhone: "+1 (555) 302-8812",
  homeAirport: "SFO"
};

export const INITIAL_TRIPS: Trip[] = [
  {
    id: "trip-tokyo",
    title: "Tokyo Digital Horizon",
    destination: "Tokyo, Japan",
    startDate: "2026-07-15",
    endDate: "2026-07-28",
    status: "active",
    chaosFactor: "High",
    flights: [
      {
        flightNo: "JL-001",
        airline: "Japan Airlines",
        departure: "SFO (San Francisco)",
        arrival: "HND (Haneda Tokyo)",
        dateTime: "2026-07-15 12:45 PM",
        status: "Delayed"
      }
    ],
    hotels: [
      {
        name: "Cerulean Tower Tokyu Hotel",
        address: "26-1 Sakuragaokacho, Shibuya City, Tokyo",
        reservationNo: "JAL-SHIBUYA-77",
        checkIn: "2026-07-16",
        checkOut: "2026-07-28"
      }
    ],
    trains: [
      {
        route: "Tokyo HND to Shibuya Express",
        trainNo: "Keikyu Line Exp",
        departureTime: "45 mins after landed"
      }
    ]
  },
  {
    id: "trip-barcelona",
    title: "Euro Design Safari",
    destination: "Barcelona, Spain",
    startDate: "2026-09-10",
    endDate: "2026-09-18",
    status: "upcoming",
    chaosFactor: "Moderate",
    flights: [
      {
        flightNo: "AF-083",
        airline: "Air France",
        departure: "SFO (San Francisco)",
        arrival: "CDG (Paris Charles de Gaulle)",
        dateTime: "2026-09-10 3:15 PM",
        status: "On Time"
      },
      {
        flightNo: "AF-1148",
        airline: "Air France",
        departure: "CDG (Paris Charles de Gaulle)",
        arrival: "BCN (Barcelona El Prat)",
        dateTime: "2026-09-11 11:30 AM",
        status: "On Time"
      }
    ],
    hotels: [
      {
        name: "Hotel Casa Fuster Grand Luxury",
        address: "Passeig de Gràcia, 132, Barcelona",
        reservationNo: "AF-BCN-994",
        checkIn: "2026-09-11",
        checkOut: "2026-09-18"
      }
    ],
    trains: []
  },
  {
    id: "trip-london",
    title: "London FinTech Summit",
    destination: "London, United Kingdom",
    startDate: "2026-04-02",
    endDate: "2026-04-06",
    status: "past",
    chaosFactor: "Low",
    flights: [
      {
        flightNo: "UA-901",
        airline: "United Airlines",
        departure: "SFO (San Francisco)",
        arrival: "LHR (London Heathrow)",
        dateTime: "2026-04-02 08:30 AM",
        status: "On Time"
      }
    ],
    hotels: [
      {
        name: "The London Edition",
        address: "10 Berners St, London W1T 3NP",
        reservationNo: "UA-LHR-228",
        checkIn: "2026-04-03",
        checkOut: "2026-04-06"
      }
    ],
    trains: []
  }
];

export const INITIAL_REPORTS: ChaosReport[] = [
  {
    id: "report-luggage",
    category: "lost_luggage",
    tripId: "trip-tokyo",
    description: "Suitcase failed to load in connection. Missing key tech hardware and change of clothes for Shibuya opening.",
    timestamp: "2026-06-13T09:12:00Z",
    status: "mitigating",
    recoveryPlan: `### 🎒 Lost Luggage Recovery Protocol: Tokyo Tech Expedition
    
WanderWise has initiated recovery protocol. Follow these critical steps immediately to secure secondary coverage and airline responsiveness:

1. **Gate Filed Report (PIR)**
   Ensure you received a **Property Irregularity Report (PIR)** at the baggage services desk in Haneda. Take a high-res photo of the physical receipt and record reference number **TYOJL94821**.
   
2. **Retrieve Emergency Stipend**
   Your frequent flyer status and Allianz policy AZ-94012-WW entitle you to up to **$350 USD** for immediate essential purchases (underwear, cosmetics, business wear). Keep all physical printed paper receipts.
   
3. **Draft Luggage Letter**
   WanderWise has generated a priority demand draft to Japan Airlines requesting courier delivery directly to the Cerulean Tower Tokyu Hotel.`,
    steps: [
      { text: "Confirm PIR (Property Irregularity Report) with code TYOJL94821 is registered", completed: true },
      { text: "Call Allianz claims desk (+1-800-ALLIANZ) to register policy AZ-94012-WW", completed: true },
      { text: "Purchase urgent tech cables and business suit (Total budget $350, save receipts)", completed: false },
      { text: "Verify courier dispatch status with JAL Haneda Team", completed: false }
    ],
    structuredPlan: {
      immediateActions: [
        { title: "File PIR (Property Irregularity Report)", desc: "Head directly to JAL baggage desk before Customs. Reference code TYOJL94821.", relativeTime: "T+10 mins" },
        { title: "Register Claim with Allianz Assistance", desc: "Notify claims under policy AZ-94012-WW to authorize initial spend limit.", relativeTime: "T+30 mins" },
        { title: "Purchase Shibuya Gear", desc: "Pick up necessary tech adapters and clothing at Shibuya Crossing Loft.", relativeTime: "T+1 hour" }
      ],
      emergencyContacts: [
        { name: "JAL Baggage Office Haneda", info: "+81-3-5757-8111", type: "Baggage Service" },
        { name: "Allianz Global Assist Line", info: "+1-800-ALLIANZ", type: "Insurer Desk" }
      ],
      budgetImpact: {
        items: [
          { expense: "Tokyo Shibuya Essential Clothing", cost: 180, isCovered: true, notes: "Allianz approved" },
          { expense: "Medical & Hygiene Necessities", cost: 45, isCovered: true, notes: "Allianz approved" }
        ],
        totalExpectedCost: 225,
        estimatedReimbursement: 225
      },
      alternateActivities: [
        { title: "Explore Shibuyagoi Underpass Malls", desc: "Browse high-end fashion completely indoor within the subway link tunnels." },
        { title: "Shibuya Crossing Photography", desc: "Take majestic umbrella action shots on the world's most famous crossing." }
      ],
      safetyRecommendations: [
        { hazard: "Missing Essential Documentation", advice: "Ensure you never place passport copies, medical prescriptions, or home physical keys inside checked baggage." }
      ],
      timeline: [
        { time: "09:00 AM", stage: "Disruption Noted", action: "Luggage designated left-behind on flight transfer at Haneda.", iconType: "alert" },
        { time: "09:30 AM", stage: "Claim Entry", action: "PIR filed successfully; generated digital lookup code TYOJL94821.", iconType: "check" },
        { time: "11:00 AM", stage: "Transit to Stay", action: "Arrived at Cerulean Tower Tokyu and synchronized front desk for carrier courier drop-off.", iconType: "luggage" }
      ]
    }
  }
];

export interface ExploreDestination {
  city: string;
  country: string;
  chaosRisk: 'Low' | 'Moderate' | 'High';
  riskFactors: string[];
  seasonalTips: string;
  backupOptions: string;
  safetyScore: number; // 0 to 10
  adaptabilityScore: number;
}

export const EXPLORE_DESTINATIONS: ExploreDestination[] = [
  {
    city: "Reykjavík",
    country: "Iceland",
    chaosRisk: "High",
    riskFactors: ["Extreme Weather Anomaly", "Volcanic Ash Advisory", "Sudden Road Icing"],
    seasonalTips: "Wind bursts can blow car doors off hinges. Always check road.is and vedur.is every mornings. Carry physical maps and thermal blankets.",
    backupOptions: "Keflavík airport has constant flight adjustments. Ensure your car rental insurance covers volcanic sand and gravel impacts specifically.",
    safetyScore: 9.8,
    adaptabilityScore: 8.5
  },
  {
    city: "Koh Samui",
    country: "Thailand",
    chaosRisk: "Moderate",
    riskFactors: ["Monsoon Deluges", "Ferry Cancellations", "Scooter Contingencies"],
    seasonalTips: "Heavy rainfall (October-December) causes flash landslides. Ferries run intermittently. Maintain emergency cash reserves for private motorboats.",
    backupOptions: "Keep Bangkok Airways customer contact on speed dial. Flights can fill up rapidly when ferries to Koh Phangan halt.",
    safetyScore: 8.2,
    adaptabilityScore: 7.2
  },
  {
    city: "Kyoto",
    country: "Japan",
    chaosRisk: "Low",
    riskFactors: ["Extreme Heat Exhaustion", "Shinkansen Typhoon Delays", "Temple Crowd Bottlenecks"],
    seasonalTips: "Extremely safe but typhoons (August-September) halt the Tokaido Shinkansen. Book secondary JR rail tickets or express highway tour buses 24h prior.",
    backupOptions: "Tokyo-Kyoto route features bullet trains. If delayed, look for local JR Kyoto line regional trains which run slower but stay active longer.",
    safetyScore: 9.9,
    adaptabilityScore: 9.2
  },
  {
    city: "Paris",
    country: "France",
    chaosRisk: "High",
    riskFactors: ["Rail Strikes (Grèves)", "Transit Lockouts", "Active Pickpocket Dens"],
    seasonalTips: "Strikes are coordinated but cause intense chaos. Read local French news (Le Figaro/RATP Twitter) 48 hrs before. Always assume Eurostar might experience shifts.",
    backupOptions: "Install Bolt/G7 app as back-ups for Paris subway. Check bus lane access as municipal strikes can block normal taxicabs.",
    safetyScore: 7.0,
    adaptabilityScore: 6.0
  },
  {
    city: "Zurich",
    country: "Switzerland",
    chaosRisk: "Low",
    riskFactors: ["Sudden Alpine Blizzard", "Avalanche Route Closures", "Premium Cost Surges"],
    seasonalTips: "Superb infrastructure but heavy winter blizzards can suspend high pass mountain train cogwheels. SBB Swiss App is perfectly synced with real-time delays.",
    backupOptions: "Swiss Travel Pass is incredibly resilient. Swapping to local postal buses is always guaranteed if high elevation trains pause.",
    safetyScore: 9.7,
    adaptabilityScore: 9.6
  }
];

export const STANDARD_CHAOS_PROTOCOLS = {
  flight_cancelled: {
    title: "Flight Cancelled Emergency Response",
    steps: [
      "Secure alternative boarding card on adjacent alliance carrier immediately.",
      "Ask gate crew for EU261 or local carriage clause voucher (Hotel / Food coupons).",
      "Do NOT exit secure airside security zone if holding checked luggage; go to flight desk."
    ]
  },
  flight_delayed: {
    title: "Flight Delay Adapter Protocol",
    steps: [
      "Check lounge access benefits; delayed status over 2h yields complementary entry codes for select cards.",
      "Notify hotel concierge of late check-in to avoid reservation void/no-show auto-cancellation.",
      "Check connection times. If connection falls below 45 minutes, notify on-site transfer team."
    ]
  },
  missed_train: {
    title: "Missed Train Adapter Protocol",
    steps: [
      "Head to JR midori windows for immediate unreserved seat boarding cards.",
      "Modify digital connection slot in smartEX mobile platform.",
      "Verify next scheduled platform departure and queue 15 mins prior."
    ]
  },
  lost_luggage: {
    title: "Baggage Loss Claim Routine",
    steps: [
      "File PIR (Property Irregularity Report) before exiting the custom inspection area.",
      "Record unique barcode reference and request direct courier destination routing.",
      "Purchase absolute hygiene kit and essentials; submit refund claim to carrier within 21 days."
    ]
  },
  bad_weather: {
    title: "Extreme Meteorological Outlets",
    steps: [
      "Check regional public highway and bullet train warning levels.",
      "Draft secondary hotel stay backup within 15-mile bubble.",
      "Call weather support lines or access official municipal warnings."
    ]
  },
  lost_wallet: {
    title: "Stolen or Lost Wallet Response",
    steps: [
      "Freeze all physical and electronic cards immediately in mobile bank portal.",
      "Launch emergency virtual card wallet token inside Google Pay/Apple Pay.",
      "Find closest police box (Koban) to register official legal loss certification."
    ]
  },
  medical_emergency: {
    title: "International Medical Distress Protocol",
    steps: [
      "Locate designated tourist clinic or modern private urgent care facility.",
      "Dial your travel insurance's 24/7 International Emergency Service line immediately.",
      "Keep diagnostic sheets, official lab panels, translation cards, and prescription receipts."
    ]
  },
  scam_suspected: {
    title: "Merchant Scam / Coercion Deflection",
    steps: [
      "Politely exit establishment and move into bright, safe open areas immediate.",
      "Check actual local prices and regulation limits on standard transport modes.",
      "Formulate bank dispute instructions or log Tout evidence with tourist center."
    ]
  },
  missed_connection: {
    title: "Tight Connection Re-Entry Plan",
    steps: [
      "Go immediately to Transit Desk (do not go landside/exit transit passport area).",
      "Ask carrier for hotel/meal accommodation if the delay is overnight.",
      "Submit updated flight data to travel insurance agent to activate delay allowance."
    ]
  },
  severe_weather: {
    title: "Extreme Weather Safety Plan",
    steps: [
      "Verify local ground transit routes in case of heavy winds or track ice.",
      "Keep mobile battery packs charged to maximum backup levels.",
      "Identify high elevation shelter zones if operating under surge/typhoon maps."
    ]
  }
};
