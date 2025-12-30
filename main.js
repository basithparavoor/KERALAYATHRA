/* ================================
   KERALAYATHRA PROGRAM DATA
================================ */

const programs = {
p1: {
  day: "Day 1",
  date: "01 January 2026",
  time: "1:30 PM",
  title: "ZIYARATH",
  description: "ULLAL SAYYID MADANI MAQAM"
},

p2: {
  day: "Day 1",
  date: "01 January 2026",
  time: "3:00 PM",
  title: "FLAG EXCHANGE",
  description: "THALAPPADY"
},

p3: {
  day: "Day 1",
  date: "01 January 2026",
  time: "5:00 PM",
  district: "KASARAGOD",
  title: "PUBLIC CONFERENCE",
  description: "NOORUL ULAMA M A ABDUL KADER MUSLIYAR NAGAR - CHERKALA"
},

p4: {
  day: "Day 2",
  date: "02 January 2026",
  time: "9:00 AM",
  district: "KANNUR",
  title: "DISTRICT ENTRY",
  description: "PAYYANNUR"
},

p5: {
  day: "Day 2",
  date: "02 January 2026",
  time: "5:00 PM",
  district: "KANNUR",
  title: "PUBLIC CONFERENCE",
  description: "KANSUL ULAMA CHITHARI HAMZA MUSLIYAR NAGAR – COLLECTORATE GROUND, KANNUR"
},

p6: {
  day: "Day 3",
  date: "03 January 2026",
  time: "9:00 AM",
  district: "KOZHIKODE NORTH",
  title: "DISTRICT ENTRY",
  description: "PERINGATHUR"
},

p7: {
  day: "Day 3",
  date: "03 January 2026",
  time: "11:00 AM",
  title: "SNEHAVIRUNNU",
  description: "NADAPURAM"
},

p8: {
  day: "Day 3",
  date: "03 January 2026",
  time: "5:00 PM",
  district: "KOZHIKODE NORTH",
  title: "PUBLIC CONFERENCE",
  description: "SHIHABUDHEEN AHMED KOYA SHALIYATI NAGAR - NADAPURAM"
},

p9: {
  day: "Day 4",
  date: "04 January 2026",
  time: "9:00 AM",
  district: "KOZHIKODE SOUTH",
  title: "DISTRICT ENTRY",
  description: "POONOOR"
},

p10: {
  day: "Day 4",
  date: "04 January 2026",
  time: "11:00 AM",
  title: "SNEHAVIRUNNU",
  description: "KOZHIKODE"
},

p11: {
  day: "Day 4",
  date: "04 January 2026",
  time: "5:00 PM",
  district: "KOZHIKODE SOUTH",
  title: "PUBLIC CONFERENCE",
  description: "VARAKKAL MULLAKKOYA THANGAL NAGAR – MUTHALAKKULAM, KOZHIKODE"
},

p12: {
  day: "Day 5",
  date: "05 January 2026",
  time: "9:00 AM",
  district: "WAYANAD",
  title: "DISTRICT ENTRY",
  description: "LAKKIDI"
},

p13: {
  day: "Day 5",
  date: "05 January 2026",
  time: "5:00 PM",
  district: "WAYANAD",
  title: "PUBLIC CONFERENCE",
  description: "PANGIL AHMED KUTTY MUSLIYAR NAGAR - KALPETTA"
},

p14: {
  day: "Day 6",
  date: "06 January 2026",
  time: "9:00 AM",
  district: "NILGIRIS",
  title: "DISTRICT ENTRY",
  description: "CHERAMBADI"
},

p15: {
  day: "Day 6",
  date: "06 January 2026",
  time: "11:00 AM",
  title: "SNEHAVIRUNNU",
  description: "NILGIRIS"
},

p16: {
  day: "Day 6",
  date: "06 January 2026",
  time: "5:00 PM",
  district: "NILGIRIS",
  title: "PUBLIC CONFERENCE",
  description: "RASHEEDUDHEEN MOOSA MUSLIYAR NAGAR - GUDALLUR"
},

p17: {
  day: "Day 7",
  date: "07 January 2026",
  time: "9:00 AM",
  district: "MALAPPURAM EAST",
  title: "DISTRICT ENTRY",
  description: "EDAKKARA"
},

p18: {
  day: "Day 7",
  date: "07 January 2026",
  time: "11:00 AM",
  title: "SNEHAVIRUNNU",
  description: "MANJERI"
},

p19: {
  day: "Day 7",
  date: "07 January 2026",
  time: "5:00 PM",
  district: "MALAPPURAM EAST",
  title: "PUBLIC CONFERENCE",
  description: "P K MUHAMMED MEERAN MUSLIYAR NAGAR - AREEKODE"
},

p20: {
  day: "Day 8",
  date: "08 January 2026",
  time: "9:00 AM",
  district: "MALAPPURAM WEST",
  title: "DISTRICT ENTRY",
  description: "OTHUKKUNGAL"
},

p21: {
  day: "Day 8",
  date: "08 January 2026",
  time: "11:00 AM",
  title: "SNEHAVIRUNNU",
  description: "TIRUR"
},

p22: {
  day: "Day 8",
  date: "08 January 2026",
  time: "5:00 PM",
  district: "MALAPPURAM WEST",
  title: "PUBLIC CONFERENCE",
  description: "VALAKKULAM ABDUL BARI MUSLIYAR NAGAR - TIRUR"
},

p23: {
  day: "Day 9",
  date: "09 January 2026",
  time: "9:00 AM",
  district: "PALAKKAD",
  title: "DISTRICT ENTRY",
  description: "THIRUVEGAPPURA"
},

p24: {
  day: "Day 9",
  date: "09 January 2026",
  time: "11:00 AM",
  title: "SNEHAVIRUNNU",
  description: "AMAYOOR"
},

p25: {
  day: "Day 9",
  date: "09 January 2026",
  time: "5:00 PM",
  district: "PALAKKAD",
  title: "PUBLIC CONFERENCE",
  description: "E K HASSAN MUSLIYAR NAGAR - OTTAPPALAM"
},

p26: {
  day: "Day 10",
  date: "10 January 2026",
  time: "9:00 AM",
  district: "THRISSUR",
  title: "DISTRICT ENTRY",
  description: "CHERUTHURUTHY"
},

p27: {
  day: "Day 10",
  date: "10 January 2026",
  time: "11:00 AM",
  title: "SNEHAVIRUNNU",
  description: "THRISSUR"
},

p28: {
  day: "Day 10",
  date: "10 January 2026",
  time: "5:00 PM",
  district: "THRISSUR",
  title: "PUBLIC CONFERENCE",
  description: "PARAVANNA MUHYUDHEEN KUTTY MUSLIYAR NAGAR - CHAVAKKAD"
},

p29: {
  day: "Day 11",
  date: "11 January 2026",
  time: "9:00 AM",
  district: "ERNAKULAM",
  title: "DISTRICT ENTRY",
  description: "PARAVUR"
},

p30: {
  day: "Day 11",
  date: "11 January 2026",
  time: "11:00 AM",
  title: "SNEHAVIRUNNU",
  description: "ERNAKULAM TOWN HALL"
},

p31: {
  day: "Day 11",
  date: "11 January 2026",
  time: "5:00 PM",
  district: "ERNAKULAM",
  title: "PUBLIC CONFERENCE",
  description: "SHAMSUL ULAMA QUTUBI MUHAMMED MUSLIYAR NAGAR – MARINE DRIVE"
},

p32: {
  day: "Day 12",
  date: "12 January 2026",
  time: "9:00 AM",
  district: "IDUKKI",
  title: "DISTRICT ENTRY",
  description: "ACHANKAVALA"
},

p33: {
  day: "Day 12",
  date: "12 January 2026",
  time: "11:00 AM",
  title: "SNEHAVIRUNNU",
  description: "THODUPUZHA"
},

p34: {
  day: "Day 12",
  date: "12 January 2026",
  time: "5:00 PM",
  district: "IDUKKI",
  title: "PUBLIC CONFERENCE",
  description: "PANAYIKKULAM ABDURAHIMAN MUSLIYAR NAGAR - THODUPUZHA"
},

p35: {
  day: "Day 13",
  date: "13 January 2026",
  time: "9:00 AM",
  district: "KOTTAYAM",
  title: "DISTRICT ENTRY",
  description: "ETTUMANUR"
},

p36: {
  day: "Day 13",
  date: "13 January 2026",
  time: "11:00 AM",
  title: "SNEHAVIRUNNU",
  description: "KOTTAYAM"
},

p37: {
  day: "Day 13",
  date: "13 January 2026",
  time: "5:00 PM",
  district: "KOTTAYAM",
  title: "PUBLIC CONFERENCE",
  description: "PALOT MUMBAKUTTY HAJI NAGAR – THIRUNAKKARA GROUND, KOTTAYAM"
},

p38: {
  day: "Day 14",
  date: "14 January 2026",
  time: "9:00 AM",
  district: "PATHANAMTHITTA",
  title: "DISTRICT ENTRY",
  description: "THIRUVALLA"
},

p39: {
  day: "Day 14",
  date: "14 January 2026",
  time: "10:00 AM",
  district: "PATHANAMTHITTA",
  title: "PUBLIC CONFERENCE",
  description: "KOYAPPA KUNJAYIN MUSLIYAR NAGAR - PATHANAMTHITTA"
},

p40: {
  day: "Day 14",
  date: "14 January 2026",
  time: "3:00 PM",
  district: "ALAPPUZHA",
  title: "DISTRICT ENTRY",
  description: "ADIKKATT KULANGARA"
},

p41: {
  day: "Day 14",
  date: "14 January 2026",
  time: "5:00 PM",
  district: "ALAPPUZHA",
  title: "PUBLIC CONFERENCE",
  description: "PUTHIYA VEETTIL ABDULLA MUSLIYAR NAGAR - KAYAMKULAM"
},

p42: {
  day: "Day 15",
  date: "15 January 2026",
  time: "9:00 AM",
  district: "KOLLAM",
  title: "DISTRICT ENTRY",
  description: "OCHIRA"
},

p43: {
  day: "Day 15",
  date: "15 January 2026",
  time: "10:00 AM",
  title: "SNEHAVIRUNNU",
  description: "KOLLAM"
},

p44: {
  day: "Day 15",
  date: "15 January 2026",
  time: "5:00 PM",
  district: "KOLLAM",
  title: "PUBLIC CONFERENCE",
  description: "PATHI ABDUL KADER MUSLIYAR NAGAR – PEERANKI GROUND, KOLLAM"
},

p45: {
  day: "Day 16",
  date: "16 January 2026",
  time: "9:00 AM",
  district: "THIRUVANANTHAPURAM",
  title: "DISTRICT ENTRY",
  description: "PARIPALLY"
},

p46: {
  day: "Day 16",
  date: "16 January 2026",
  time: "5:00 PM",
  district: "THIRUVANANTHAPURAM",
  title: "CLOSING CEREMONY",
  description: "THAJUL ULAMA SAYYID ABDULRAHMAN AL BUKHARI NAGAR – PUTHARIKKANDAM GROUND"
},

p47: {
  day: "Day 16",
  date: "16 January 2026",
  time: "8:00 PM",
  district: "THIRUVANANTHAPURAM",
  title: "MI'RAJ CONFERENCE",
  description: "THAJUL ULAMA SAYYID ABDULRAHMAN AL BUKHARI NAGAR – PUTHARIKKANDAM GROUND"
}

};


/* ================================
   SHOW PROGRAM DETAILS
================================ */

function showProgram(id) {

  const p = programs[id];
  if (!p) return;

  document.getElementById("map-info").innerHTML = `
    <h3>${p.title}</h3>
    <p><strong>${p.day}</strong></p>
    <p><strong>Date:</strong> ${p.date}</p>
    <p><strong>Time:</strong> ${p.time}</p>
    <p><strong>District:</strong> ${p.district}</p>
    <p>${p.description}</p>
  `;
}
