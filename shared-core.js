(function (window) {
  'use strict';

  window.escapeHtml = function (str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  window.encodeJsArg = function (str) {
    return encodeURIComponent(str === null || str === undefined ? '' : String(str)).replace(/'/g, '%27');
  };

  const SEED_DATA = {
    users: [
      { id: "U-001", username: "admin@lab.com", password: "admin321", role: "admin", name: "Administrator" },
      { id: "U-002", username: "user@lab.com", password: "user123", role: "user", name: "Standard User" },
      { id: "U-003", username: "Saranyap@mitrphol.com", password: "user123", role: "user", name: "Saranya Phaengthai" },
      { id: "U-004", username: "Waranyan@mitrphol.com", password: "user123", role: "user", name: "Waranya Natesuntorn" },
      { id: "U-005", username: "Ratchaniwanj@mitrphol.com", password: "user123", role: "user", name: "Ratchaniwan Jaemsaeng" },
      { id: "U-006", username: "Prayooths@mitrphol.com", password: "user123", role: "user", name: "Prayooth Saothong" },
      { id: "U-007", username: "Chokchais@mitrphol.com", password: "user123", role: "user", name: "Chokchai Sompugdee" },
      { id: "U-008", username: "Atiyat@mitrphol.com", password: "user123", role: "user", name: "Atiya Techaparin" },
      { id: "U-009", username: "Kridsanak@mitrphol.com", password: "user123", role: "user", name: "Kridsana Krisomdee" },
      { id: "U-010", username: "Jirachayak@mitrphol.com", password: "user123", role: "user", name: "Jirachaya Klinsumalee" }
    ],
    buildings: [
      { id: 5, name: "PP2_Fermentation unit" },
      { id: 6, name: "PP2_Production Trial Unit (P16)" },
      { id: 7, name: "PP2_Analytical Lab" },
      { id: 8, name: "PP2_General Micro Lab" },
      { id: 9, name: "PP2_Preparation room" },
      { id: 10, name: "PP2_Utility" },
      { id: 11, name: "PP2_Washing room" },
      { id: 12, name: "PP2_Biosafety Level 2 (BSL2)" },
      { id: 1770461142946, name: "Micro Lab" }
    ],
    technicians: [
      "Greattech Cybernetics Co., Ltd.",
      "NextBio (Thailand) Co., Ltd.",
      "Alfa Laval (Thailand) Co., Ltd.",
      "Buchi (Thailand) Co., Ltd.",
      "Preecha Phuachotthanakul",
      "N.Y.R. Limited Partnership",
      "Envision Lab System Co., Ltd.",
      "S.A. (Khon Kaen) Co., Ltd.",
      "Mettler-Toledo (Thailand) Co., Ltd."
    ],
    reporters: [
      "Laboratory Technician",
      "Administrative Staff",
      "Saranya Phaengthai",
      "Waranya Natesuntorn",
      "Ratchaniwan Jaemsaeng",
      "Prayooth Saothong",
      "Chokchai Sompugdee",
      "Atiya Techaparin",
      "Kridsana Krisomdee",
      "Jirachaya Klinsumalee"
    ],
    equipments: [
      { id: "EQ-001", name: "Autoclave", building_id: 5, serial: "AC-5001", custodian: "Admin" },
      { id: "EQ-002", name: "50L Fermenter", building_id: 5, serial: "FM-050", custodian: "Saranya Phaengthai" },
      { id: "EQ-003", name: "500L Fermenter", building_id: 5, serial: "FM-500", custodian: "Saranya Phaengthai" },
      { id: "EQ-004", name: "750L Hot Air Oven", building_id: 5, serial: "OV-750", custodian: "Admin" },
      { id: "EQ-005", name: "500L Mixing tank", building_id: 6, serial: "MX-500", custodian: "Waranya Natesuntorn" },
      { id: "EQ-006", name: "500L Pretreatment tank", building_id: 6, serial: "PT-500", custodian: "Waranya Natesuntorn" },
      { id: "EQ-007", name: "20L Rotary evaporator", building_id: 6, location: "PP2_Production Trial Unit (P16)", model: "-", serial: "RE-020", custodian: "Ratchaniwan Jaemsaeng" },
      { id: "EQ-008", name: "Falling Film Evaporator (10L/h)", building_id: 6, serial: "FFE-10", custodian: "Ratchaniwan Jaemsaeng" },
      { id: "EQ-009", name: "Mini Spray Dry (Buchi-B290)", building_id: 6, serial: "SD-290", custodian: "Kridsana Krisomdee" },
      { id: "EQ-010", name: "Pilot Spray Dry", building_id: 6, serial: "PSD-01", custodian: "Kridsana Krisomdee" },
      { id: "EQ-011", name: "Separator (Alfa Laval)", building_id: 6, serial: "AL-SEP", custodian: "Chokchai Sompugdee" },
      { id: "EQ-012", name: "Tubular centrifuge", building_id: 6, serial: "TC-01", custodian: "Chokchai Sompugdee" },
      { id: "EQ-013", name: "Sequential Simulated Moving Bed (SMB)", building_id: 6, serial: "SMB-01", custodian: "Admin" },
      { id: "EQ-014", name: "Autoclave, Hirayama", building_id: 6, serial: "HA-01", custodian: "Admin" },
      { id: "EQ-015", name: "Multi-function automatic filling machine", building_id: 6, serial: "MF-01", custodian: "Admin" },
      { id: "EQ-016", name: "Vacuum packager", building_id: 6, serial: "VP-01", custodian: "Admin" },
      { id: "EQ-017", name: "Packing machine", building_id: 6, serial: "PM-01", custodian: "Admin" },
      { id: "EQ-018", name: "Filter press", building_id: 6, serial: "FP-01", custodian: "Admin" },
      { id: "EQ-019", name: "HPLC (Waters)", building_id: 7, serial: "WAT-01", custodian: "Atiya Techaparin" },
      { id: "EQ-020", name: "Incubator Shaker (Innova)", building_id: 7, serial: "INV-01", custodian: "Atiya Techaparin" },
      { id: "EQ-021", name: "Tangential Flow Fitration (Merck)", building_id: 7, serial: "TFF-01", custodian: "Admin" },
      { id: "EQ-022", name: "Centrifuge Floor Type (Lynx4000))", building_id: 8, serial: "LX-4000", custodian: "Kridsana Krisomdee" },
      { id: "EQ-023", name: "Incubator Shaker (InfrosTH))", building_id: 8, serial: "INF-01", custodian: "Kridsana Krisomdee" },
      { id: "EQ-024", name: "Incubator (Memmert) No.1", building_id: 8, serial: "MEM-01", custodian: "Saranya Phaengthai" },
      { id: "EQ-025", name: "Incubator (Memmert) No.2", building_id: 8, serial: "MEM-02", custodian: "Saranya Phaengthai" },
      { id: "EQ-026", name: "Moisture analyzer", building_id: 8, serial: "MA-01", custodian: "Atiya Techaparin" },
      { id: "EQ-027", name: "Biosafety Cabinet", building_id: 8, serial: "BSC-01", custodian: "Kridsana Krisomdee" },
      { id: "EQ-028", name: "Spectrophotometer", building_id: 8, serial: "SPEC-01", custodian: "Atiya Techaparin" },
      { id: "EQ-029", name: "Fume hood", building_id: 9, serial: "FH-01", custodian: "Admin" },
      { id: "EQ-030", name: "Thermomixer", building_id: 9, serial: "TM-01", custodian: "Admin" },
      { id: "EQ-031", name: "UV Auto Dry Desiccator", building_id: 9, serial: "UV-01", custodian: "Admin" },
      { id: "EQ-032", name: "Boiler", building_id: 10, serial: "BL-01", custodian: "Admin" },
      { id: "EQ-033", name: "RO Water Unit", building_id: 10, serial: "RO-01", custodian: "Admin" },
      { id: "EQ-034", name: "Air Supply Unit", building_id: 10, serial: "AS-01", custodian: "Admin" },
      { id: "EQ-035", name: "Hot Air Oven (Memmert UF260))", building_id: 11, serial: "MEM-UF", custodian: "Admin" },
      { id: "EQ-036", name: "Water Purifier (Arioso UP900))", building_id: 11, serial: "ARI-900", custodian: "Kridsana Krisomdee" },
      { id: "EQ-037", name: "ICE Maker", building_id: 11, serial: "IM-01", custodian: "Admin" },
      { id: "EQ-038", name: "Freezer -80 C (Eppendorf)", building_id: 12, serial: "EPP-80", custodian: "Jirachaya Klinsumalee" },
      { id: "EQ-039", name: "Freezer -20 C (Panasonic)", building_id: 12, serial: "PAN-20", custodian: "Jirachaya Klinsumalee" },
      { id: "EQ-040", name: "Autoclave HVA110 (Hirayama)", building_id: 12, serial: "HVA-110", custodian: "Admin" },
      { id: "EQ-041", name: "Refridgerator centrifuge", building_id: 12, serial: "RC-01", custodian: "Admin" },
      { id: "EQ-042", name: "Spectrophotometer (Jenway)", building_id: 12, serial: "JEN-01", custodian: "Admin" },
      { id: "EQ-043", name: "Incubator shaker (Biosan)", building_id: 12, serial: "BIO-01", custodian: "Admin" },
      { id: "EQ-044", name: "YSI 2900D", building_id: 12, serial: "YSI-2900", custodian: "Admin" },
      { id: "EQ-045", name: "Waterless bead bath", building_id: 12, serial: "BB-01", custodian: "Admin" },
      { id: "EQ-046", name: "BSC (ESCO)", building_id: 12, serial: "ESC-01", custodian: "Kridsana Krisomdee" },
      { id: "EQ-047", name: "42 L fermenter Techfros", building_id: 12, serial: "TF-42", custodian: "Admin" },
      { id: "EQ-048", name: "Chiller for techfors", building_id: 12, serial: "CH-01", custodian: "Admin" },
      { id: "EQ-049", name: "Steam generator", building_id: 12, serial: "SG-01", custodian: "Admin" },
      { id: "EQ-050", name: "1L Multifros fermenter #1", building_id: 12, serial: "MF-101", custodian: "Admin" },
      { id: "EQ-051", name: "1L Multifros fermenter #2", building_id: 12, serial: "MF-102", custodian: "Admin" },
      { id: "EQ-052", name: "1L Multifros fermenter #3", building_id: 12, serial: "MF-103", custodian: "Admin" },
      { id: "EQ-053", name: "1L Multifros fermenter #4", building_id: 12, serial: "MF-104", custodian: "Admin" },
      { id: "EQ-054", name: "1L Multifros fermenter #5", building_id: 12, serial: "MF-105", custodian: "Admin" },
      { id: "EQ-055", name: "1L Multifros fermenter #6", building_id: 12, serial: "MF-106", custodian: "Admin" },
      { id: "EQ-056", name: "5L Minifros #1", building_id: 12, serial: "MN-501", custodian: "Admin" },
      { id: "EQ-057", name: "5L Minifros #2", building_id: 12, serial: "MN-502", custodian: "Admin" },
      { id: "EQ-058", name: "Refrigerator (MITSUBISHI)", building_id: 7, serial: "MIT-01", custodian: "Admin" },
      { id: "EQ-059", name: "Microplate Reader", building_id: 7, serial: "MPR-01", custodian: "Atiya Techaparin" },
      { id: "EQ-060", name: "Gel Doc (BioRad)", building_id: 7, serial: "GD-01", custodian: "Atiya Techaparin" },
      { id: "EQ-061", name: "Sonicator", building_id: 7, serial: "SON-01", custodian: "Admin" },
      { id: "EQ-062", name: "Water bath (Lauda)", building_id: 8, serial: "LAU-01", custodian: "Admin" },
      { id: "EQ-063", name: "Water bath (Thermo scientific)", building_id: 8, serial: "TS-01", custodian: "Admin" },
      { id: "EQ-064", name: "Microwave 1100W", building_id: 8, serial: "MW-01", custodian: "Admin" },
      { id: "EQ-065", name: "Microcentrifuge (Beckman coulter)", building_id: 8, serial: "MC-01", custodian: "Admin" },
      { id: "EQ-066", name: "3-Door Refrigerator (4C), Natural (no.1)", building_id: 6, serial: "REF-01", custodian: "Admin" },
      { id: "EQ-067", name: "3-Door Refrigerator (4C), Natural (no.2)", building_id: 6, serial: "REF-02", custodian: "Admin" },
      { id: "EQ-068", name: "Refrigerator (-20C), Haier", building_id: 6, serial: "HAI-01", custodian: "Admin" },
      { id: "EQ-069", name: "2-Door Refrigerator (4C), POL-EKO", building_id: 6, serial: "POL-01", custodian: "Admin" },
      { id: "EQ-070", name: "Water bath, Memmert", building_id: 6, serial: "MEM-WB", custodian: "Admin" },
      { id: "EQ-071", name: "Water bath, Memmert from DC", building_id: 6, serial: "MEM-DC", custodian: "Admin" },
      { id: "EQ-072", name: "Analytical Balance 60 kg, Mettler-toledo", building_id: 6, serial: "BAL-60", custodian: "Admin" },
      { id: "EQ-073", name: "Centrifuge from New business, Hermle", building_id: 6, serial: "CEN-NB", custodian: "Admin" },
      { id: "EQ-074", name: "Overhead stirrer, IKA Eurostar 200", building_id: 6, serial: "IKA-200", custodian: "Admin" },
      { id: "EQ-075", name: "Air Conditioner, Carrier 60,000 BTU no.1", building_id: 6, serial: "AC-601", custodian: "Admin" },
      { id: "EQ-076", name: "Air Conditioner, Carrier 60,000 BTU no.2", building_id: 6, serial: "AC-602", custodian: "Admin" },
      { id: "EQ-077", name: "Air Conditioner, Carrier 60,000 BTU no.3", building_id: 6, serial: "AC-603", custodian: "Admin" },
      { id: "EQ-078", name: "Peristaltic pump (Lab F6), Shenchen no.1", building_id: 6, serial: "PP-F61", custodian: "Admin" },
      { id: "EQ-079", name: "Peristaltic pump (Lab F6), Shenchen no.2", building_id: 6, serial: "PP-F62", custodian: "Admin" },
      { id: "EQ-080", name: "Peristaltic pump (Lab F6), Shenchen no.3", building_id: 6, serial: "PP-F63", custodian: "Admin" },
      { id: "EQ-081", name: "Peristaltic pump (Lab F6), Shenchen no.4", building_id: 6, serial: "PP-F64", custodian: "Admin" },
      { id: "EQ-082", name: "Peristaltic pump (Lab F6), Shenchen no.5", building_id: 6, serial: "PP-F65", custodian: "Admin" },
      { id: "EQ-083", name: "Peristaltic pump (Lab N3), Shenchen no.1", building_id: 6, serial: "PP-N31", custodian: "Admin" },
      { id: "EQ-084", name: "Peristaltic pump (Lab N3), Shenchen no.2", building_id: 6, serial: "PP-N32", custodian: "Admin" },
      { id: "EQ-085", name: "Peristaltic pump (Lab N3), Shenchen no.3", building_id: 6, serial: "PP-N33", custodian: "Admin" },
      { id: "EQ-086", name: "Peristaltic pump (BT101F) from N'Ae", building_id: 6, serial: "PP-AE", custodian: "Admin" },
      { id: "EQ-087", name: "Spray dry (B-290)", building_id: 1770461142946, serial: "SD-ML", custodian: "Kridsana Krisomdee" },
      { id: "EQ-088", name: "Refrigerator, Panasonic", building_id: 1770461142946, serial: "PAN-ML", custodian: "Kridsana Krisomdee" },
      { id: "EQ-089", name: "Rotary evaporator, Eyela", building_id: 1770461142946, serial: "EYE-ML", custodian: "Kridsana Krisomdee" },
      { id: "EQ-090", name: "pH & CD meter", building_id: 6, serial: "PH-CD", custodian: "Admin" }
    ],
    records: [
      { id: 1770458821533, equipment_name: "Pilot Spray Dry", building: "PP2_Production Trial Unit (P16)", type: "calibration", service_date: "2024-07-16", next_service_date: "2026-07-16", maintenance_cost: "8000", technicians: ["Greattech Cybernetics Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "", additional_files: ["Demo_Manual_v1.pdf", "Calibration_Cert.pdf"] },
      { id: 1770459393734, equipment_name: "Water Purifier (Arioso UP900))", building: "PP2_Washing room", type: "repair", service_date: "2024-07-24", next_service_date: "2025-08-07", maintenance_cost: "15300", technicians: ["NextBio (Thailand) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770459648390, equipment_name: "Water Purifier (Arioso UP900))", building: "PP2_Washing room", type: "repair", service_date: "2025-08-07", next_service_date: "", maintenance_cost: "29200", technicians: ["NextBio (Thailand) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770459871942, equipment_name: "Water Purifier (Arioso UP900))", building: "PP2_Washing room", type: "repair", service_date: "2025-03-31", next_service_date: "", maintenance_cost: "51100", technicians: ["NextBio (Thailand) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770460540632, equipment_name: "Water Purifier (Arioso UP900))", building: "PP2_Washing room", type: "repair", service_date: "2025-11-17", next_service_date: "", maintenance_cost: "6650", technicians: ["NextBio (Thailand) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770460788184, equipment_name: "Separator (Alfa Laval)", building: "PP2_Production Trial Unit (P16)", type: "calibration", service_date: "2024-06-18", next_service_date: "2026-06-18", maintenance_cost: "93000", technicians: ["Alfa Laval (Thailand) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770461421061, equipment_name: "Spray dry (B-290)", building: "Micro Lab", type: "repair", service_date: "2025-07-09", next_service_date: "", maintenance_cost: "5200", technicians: ["Buchi (Thailand) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770461915055, equipment_name: "Refrigerator, Panasonic", building: "Micro Lab", type: "repair", service_date: "2025-04-03", next_service_date: "", maintenance_cost: "3400", technicians: ["Preecha Phuachotthanakul"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770462031456, equipment_name: "3-Door Refrigerator (4C), Natural (no.2)", building: "PP2_Production Trial Unit (P16)", type: "repair", service_date: "2025-03-13", next_service_date: "", maintenance_cost: "9000", technicians: ["Preecha Phuachotthanakul"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770462398376, equipment_name: "Centrifuge Floor Type (Lynx4000))", building: "PP2_General Micro Lab", type: "repair", service_date: "2024-08-07", next_service_date: "", maintenance_cost: "290000", technicians: ["N.Y.R. Limited Partnership"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770462497841, equipment_name: "Centrifuge Floor Type (Lynx4000))", building: "PP2_General Micro Lab", type: "repair", service_date: "2024-08-09", next_service_date: "", maintenance_cost: "349245", technicians: ["Envision Lab System Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770462803655, equipment_name: "Rotary evaporator, Eyela", building: "Micro Lab", type: "repair", service_date: "2024-12-12", next_service_date: "", maintenance_cost: "28000", technicians: ["S.A. (Khon Kaen) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770462917214, equipment_name: "Rotary evaporator, Eyela", building: "Micro Lab", type: "repair", service_date: "2025-06-19", next_service_date: "", maintenance_cost: "14800", technicians: ["S.A. (Khon Kaen) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770463587072, equipment_name: "pH & CD meter", building: "PP2_Production Trial Unit (P16)", type: "repair", service_date: "2025-01-31", next_service_date: "", maintenance_cost: "1475", technicians: ["Mettler-Toledo (Thailand) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770464269413, equipment_name: "Moisture analyzer", building: "PP2_General Micro Lab", type: "calibration", service_date: "2025-10-16", next_service_date: "2026-10-16", maintenance_cost: "14590", technicians: ["Mettler-Toledo (Thailand) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770464690031, equipment_name: "Pilot Spray Dry", building: "PP2_Production Trial Unit (P16)", type: "calibration", service_date: "2023-07-06", next_service_date: "2024-07-06", maintenance_cost: "16500", technicians: ["Greattech Cybernetics Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
      { id: 1770465149396, equipment_name: "Separator (Alfa Laval)", building: "PP2_Production Trial Unit (P16)", type: "calibration", service_date: "2023-02-16", next_service_date: "2024-02-16", maintenance_cost: "99278", technicians: ["Alfa Laval (Thailand) Co., Ltd."], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" }
    ],
    bookings: [
      {
        id: "BK-1001",
        equipmentId: "EQ-001",
        user: "Saranya Phaengthai",
        userEmail: "Saranyap@mitrphol.com",
        start: new Date(Date.now() - 3600000 * 4).toISOString(),
        end: new Date(Date.now() - 3600000 * 2).toISOString(),
        status: "completed",
        purpose: "Sterilization of media for fermentation batch #A4"
      },
      {
        id: "BK-1002",
        equipmentId: "EQ-002",
        user: "Waranya Natesuntorn",
        userEmail: "Waranyan@mitrphol.com",
        start: new Date(Date.now() - 3600000).toISOString(),
        end: new Date(Date.now() + 3600000 * 3).toISOString(),
        status: "in-use",
        purpose: "50L Pilot Yeast culture run"
      }
    ],
    auditLogs: [
      {
        id: 1770450000000,
        timestamp: "2024-07-16T08:30:00.000Z",
        user: "Administrator",
        action: "System Init",
        details: "MPIR Lab Suite seed database initialized."
      },
      {
        id: 1770458821533,
        timestamp: "2024-07-16T10:15:00.000Z",
        user: "Kridsana Krisomdee",
        action: "Add Record",
        details: "Calibration recorded: Pilot Spray Dry (Greattech Cybernetics Co., Ltd.)"
      },
      {
        id: 1770460788184,
        timestamp: "2024-08-09T14:20:00.000Z",
        user: "Kridsana Krisomdee",
        action: "Add Record",
        details: "Repair recorded: Centrifuge Floor Type (Envision Lab System Co., Ltd.)"
      },
      {
        id: 1770464269413,
        timestamp: "2025-10-16T09:00:00.000Z",
        user: "Kridsana Krisomdee",
        action: "Add Record",
        details: "Calibration recorded: Moisture analyzer (Mettler-Toledo (Thailand) Co., Ltd.)"
      }
    ]
  };

  const LabCompressor = {
    isSupported() {
      return typeof CompressionStream !== 'undefined' && typeof DecompressionStream !== 'undefined';
    },

    base64ToBytes(base64) {
      const binStr = atob(base64);
      const len = binStr.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binStr.charCodeAt(i);
      }
      return bytes;
    },

    bytesToBase64(bytes) {
      let binStr = '';
      const len = bytes.byteLength;
      const chunkSize = 8192;
      for (let i = 0; i < len; i += chunkSize) {
        binStr += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(i + chunkSize, len)));
      }
      return btoa(binStr);
    },

    async compressDataUrl(dataUrl, fileName = 'file') {
      if (!dataUrl || typeof dataUrl !== 'string') return { name: fileName, data: '' };
      if (!dataUrl.startsWith('data:')) {
        return { name: fileName, compressed: false, data: dataUrl };
      }

      const commaIdx = dataUrl.indexOf(',');
      const header = dataUrl.substring(0, commaIdx);
      const base64 = dataUrl.substring(commaIdx + 1);
      const mimeMatch = header.match(/:(.*?);/);
      const mimeType = mimeMatch ? mimeMatch[1] : 'application/pdf';

      if (!this.isSupported()) {
        return {
          name: fileName,
          compressed: false,
          mimeType,
          data: dataUrl
        };
      }

      try {
        const rawBytes = this.base64ToBytes(base64);
        const origSize = rawBytes.length;

        const cs = new CompressionStream('gzip');
        const writer = cs.writable.getWriter();
        writer.write(rawBytes);
        writer.close();

        const compBuffer = await new Response(cs.readable).arrayBuffer();
        const compBytes = new Uint8Array(compBuffer);
        const compSize = compBytes.length;

        const compBase64 = this.bytesToBase64(compBytes);
        const ratioNum = origSize > 0 ? Math.round((1 - compSize / origSize) * 100) : 0;
        const ratio = (ratioNum > 0 ? ratioNum : 0) + '%';

        return {
          name: fileName,
          compressed: true,
          format: 'gzip',
          mimeType,
          origSize,
          compSize,
          ratio,
          data: compBase64
        };
      } catch (err) {
        console.warn("[LabCompressor] Compression fallback:", err);
        return {
          name: fileName,
          compressed: false,
          mimeType,
          data: dataUrl
        };
      }
    },

    async decompressToBlob(fileObj) {
      if (!fileObj) return null;
      const mimeType = fileObj.mimeType || 'application/pdf';

      if (fileObj.compressed && fileObj.format === 'gzip' && this.isSupported() && fileObj.data) {
        try {
          const compBytes = this.base64ToBytes(fileObj.data);
          const ds = new DecompressionStream('gzip');
          const writer = ds.writable.getWriter();
          writer.write(compBytes);
          writer.close();

          const decompBuffer = await new Response(ds.readable).arrayBuffer();
          return new Blob([decompBuffer], { type: mimeType });
        } catch (err) {
          console.warn("[LabCompressor] decompressToBlob stream error:", err);
        }
      }

      const data = fileObj.data || (typeof fileObj === 'string' ? fileObj : '');
      if (!data) return null;

      try {
        if (data.startsWith('data:')) {
          const commaIdx = data.indexOf(',');
          const base64 = data.substring(commaIdx + 1);
          const bytes = this.base64ToBytes(base64);
          return new Blob([bytes], { type: mimeType });
        }
        const bytes = this.base64ToBytes(data);
        return new Blob([bytes], { type: mimeType });
      } catch (e) {
        return null;
      }
    },

    async decompressToDataUrl(fileObj) {
      if (!fileObj) return '';
      if (typeof fileObj === 'string') return fileObj;

      if (!fileObj.compressed) {
        return fileObj.data || '';
      }

      if (fileObj.format === 'gzip' && this.isSupported()) {
        try {
          const compBytes = this.base64ToBytes(fileObj.data);
          const ds = new DecompressionStream('gzip');
          const writer = ds.writable.getWriter();
          writer.write(compBytes);
          writer.close();

          const decompBuffer = await new Response(ds.readable).arrayBuffer();
          const decompBytes = new Uint8Array(decompBuffer);
          const decompBase64 = this.bytesToBase64(decompBytes);
          return `data:${fileObj.mimeType || 'application/pdf'};base64,${decompBase64}`;
        } catch (err) {
          console.error("[LabCompressor] Decompression error:", err);
          return fileObj.data || '';
        }
      }

      return fileObj.data || '';
    }
  };

  const LabPoStorage = {
    IDB_NAME: 'CarePlusStorage',
    IDB_STORE: 'poFiles',
    STATE_STORE: 'appState',
    IDB_VERSION: 2,
    _db: null,

    open() {
      if (this._db) return Promise.resolve(this._db);
      return new Promise((resolve) => {
        if (typeof indexedDB === 'undefined') { resolve(null); return; }
        const req = indexedDB.open(this.IDB_NAME, this.IDB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(this.IDB_STORE)) db.createObjectStore(this.IDB_STORE);
          if (!db.objectStoreNames.contains(this.STATE_STORE)) db.createObjectStore(this.STATE_STORE);
        };
        req.onsuccess = (e) => {
          this._db = e.target.result;
          this._db.onclose = () => { this._db = null; };
          resolve(this._db);
        };
        req.onerror = (e) => {
          console.warn("LabPoStorage open error:", e);
          resolve(null);
        };
      });
    },

    async _tx(storeName, mode, work) {
      const db = await this.open();
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(storeName, mode);
          work(tx.objectStore(storeName));
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
          tx.onabort = () => resolve(false);
        } catch (e) {
          console.warn('LabPoStorage tx error:', e);
          resolve(false);
        }
      });
    },

    async getAll() {
      const db = await this.open();
      if (!db) return {};
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(this.IDB_STORE, 'readonly');
          const store = tx.objectStore(this.IDB_STORE);
          const res = {};
          const req = store.openCursor();
          req.onsuccess = (e) => {
            const cursor = e.target.result;
            if (cursor) {
              res[String(cursor.key)] = cursor.value;
              cursor.continue();
            } else {
              resolve(res);
            }
          };
          req.onerror = () => resolve({});
        } catch (e) {
          resolve({});
        }
      });
    },

    save(id, files) {
      if (!id || !files) return Promise.resolve(false);
      return this._tx(this.IDB_STORE, 'readwrite', store => store.put(files, String(id)));
    },

    saveMany(dict) {
      if (!dict || typeof dict !== 'object') return Promise.resolve(false);
      return this._tx(this.IDB_STORE, 'readwrite', store => {
        for (const [k, v] of Object.entries(dict)) {
          if (v) store.put(v, String(k));
        }
      });
    },

    delete(id) {
      return this._tx(this.IDB_STORE, 'readwrite', store => {
        store.delete(String(id));
        if (!isNaN(Number(id))) store.delete(Number(id));
      });
    },

    deleteKeys(keys) {
      if (!Array.isArray(keys) || keys.length === 0) return Promise.resolve(false);
      return this._tx(this.IDB_STORE, 'readwrite', store => {
        keys.forEach(k => {
          store.delete(String(k));
          if (!isNaN(Number(k))) store.delete(Number(k));
        });
      });
    },

    clearFiles() {
      return this._tx(this.IDB_STORE, 'readwrite', store => store.clear());
    },

    saveAppState(state) {
      if (!state || typeof state !== 'object') return Promise.resolve(false);
      return this._tx(this.STATE_STORE, 'readwrite', store => store.put(state, 'main'));
    },

    async loadAppState() {
      const db = await this.open();
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(this.STATE_STORE, 'readonly');
          const req = tx.objectStore(this.STATE_STORE).get('main');
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch (e) {
          resolve(null);
        }
      });
    }
  };

  const STORAGE_KEY = 'NoteLabState_Merged';

  const LabStateBridge = {
    getSeedData() {
      return JSON.parse(JSON.stringify(SEED_DATA));
    },

    normalizeBuildingName(name) {
      if (!name || typeof name !== 'string') return '';
      return name.trim();
    },

    _toMs(val) {
      if (!val) return 0;
      if (typeof val === 'number') return isFinite(val) ? val : 0;
      const t = Date.parse(val);
      return isNaN(t) ? 0 : t;
    },

    _eqIdVariants(id) {
      const s = String(id || '').trim();
      if (!s) return [];
      const out = new Set([s]);
      const m = s.match(/^(?:EQ-)?(\d+)$/i);
      if (m) {
        const num = parseInt(m[1], 10);
        out.add('EQ-' + String(num).padStart(3, '0'));
        out.add('EQ-' + String(num));
        out.add(String(num));
      }
      return Array.from(out);
    },

    nextUniqueEquipmentId(state) {
      const st = state || this.getStateInternal() || {};
      let maxNum = 0;
      const usedNums = new Set();
      const scanId = (raw) => {
        const m = String(raw || '').trim().match(/^(?:EQ-)?(\d+)$/i);
        if (m) {
          const n = parseInt(m[1], 10);
          if (!isNaN(n)) {
            usedNums.add(n);
            if (n < 1000000 && n > maxNum) maxNum = n;
          }
        }
      };
      (st.equipments || st.equipment || []).forEach(e => e && scanId(e.id));
      (st.deletedEquipmentIds || []).forEach(scanId);
      Object.keys(st.deletedEquipmentAt || {}).forEach(scanId);
      (SEED_DATA.equipments || []).forEach(e => e && scanId(e.id));
      let candidate = Math.max(maxNum + 1, (st.equipments || []).length + 1);
      while (usedNums.has(candidate)) candidate++;
      return 'EQ-' + String(candidate).padStart(3, '0');
    },

    nextUniqueUserId(state) {
      const st = state || this.getStateInternal() || {};
      let maxNum = 0;
      const usedNums = new Set();
      const scanId = (raw) => {
        const m = String(raw || '').trim().match(/^U-(\d+)$/i);
        if (m) {
          const n = parseInt(m[1], 10);
          if (!isNaN(n)) {
            usedNums.add(n);
            if (n < 1000000 && n > maxNum) maxNum = n;
          }
        }
      };
      (st.users || []).forEach(u => u && scanId(u.id));
      (st.deletedUserIds || []).forEach(scanId);
      Object.keys(st.deletedUserAt || {}).forEach(scanId);
      (SEED_DATA.users || []).forEach(u => u && scanId(u.id));
      let candidate = Math.max(maxNum + 1, (st.users || []).length + 1);
      while (usedNums.has(candidate)) candidate++;
      return 'U-' + String(candidate).padStart(3, '0');
    },

    trackDeletedUserId(id) {
      if (id === undefined || id === null) return;
      const strId = String(id).trim();
      if (!strId) return;
      try {
        const state = this.getStateInternal();
        let deletedIds = Array.isArray(state.deletedUserIds) ? [...state.deletedUserIds] : [];
        if (!deletedIds.includes(strId)) deletedIds.push(strId);
        const deletedAt = { ...(state.deletedUserAt || {}) };
        deletedAt[strId] = Date.now();
        const remaining = (state.users || []).filter(u => u && String(u.id).trim() !== strId);
        const updated = { ...state, deletedUserIds: deletedIds, deletedUserAt: deletedAt, users: remaining };
        const saved = this.saveState(updated);
        if (typeof this.flushSync === 'function') this.flushSync(true);
        return saved;
      } catch (e) {
        console.warn("[LabStateBridge] trackDeletedUserId error:", e);
      }
    },

    unblockUser(id) {
      const strId = String(id || '').trim();
      if (!strId) return;
      try {
        const state = this.getStateInternal();
        const deletedIds = (state.deletedUserIds || []).filter(x => String(x || '').trim() !== strId);
        const deletedAt = { ...(state.deletedUserAt || {}) };
        if (Object.prototype.hasOwnProperty.call(deletedAt, strId)) deletedAt[strId] = 0;
        state.deletedUserIds = deletedIds;
        state.deletedUserAt = deletedAt;
        this.saveState(state, true);
      } catch (e) { }
    },

    unblockBuilding(id) {
      const strId = String(id || '').trim();
      if (!strId) return;
      try {
        const state = this.getStateInternal();
        const deletedIds = (state.deletedBuildingIds || []).filter(x => String(x || '').trim() !== strId);
        const deletedAt = { ...(state.deletedBuildingAt || {}) };
        if (Object.prototype.hasOwnProperty.call(deletedAt, strId)) deletedAt[strId] = 0;
        state.deletedBuildingIds = deletedIds;
        state.deletedBuildingAt = deletedAt;
        this.saveState(state, true);
      } catch (e) { }
    },

    ensureRotavap20LInP16(state) {
      if (!state || typeof state !== 'object') return false;
      if (state.patchesApplied && state.patchesApplied.rotavap20L_p16_v2) return false;

      const nowMs = Date.now();
      const nowIso = new Date(nowMs).toISOString();
      if (!Array.isArray(state.buildings)) state.buildings = JSON.parse(JSON.stringify(SEED_DATA.buildings));
      if (!Array.isArray(state.equipments)) state.equipments = Array.isArray(state.equipment) ? state.equipment : [];

      let targetBld = state.buildings.find(b => b && /ห้อง\s*production\s*trial.*p16/i.test(String(b.name || '')))
        || state.buildings.find(b => b && /production\s*trial.*p16|\(p16\)/i.test(String(b.name || '')))
        || state.buildings.find(b => b && String(b.id) === '6');

      if (!targetBld) {
        targetBld = { id: 6, name: 'ห้องProduction trial (P16)', updatedAt: nowMs };
        state.buildings.push(targetBld);
        if (Array.isArray(state.deletedBuildingIds)) {
          state.deletedBuildingIds = state.deletedBuildingIds.filter(x => String(x).trim() !== '6');
        }
        if (state.deletedBuildingAt && Object.prototype.hasOwnProperty.call(state.deletedBuildingAt, '6')) {
          state.deletedBuildingAt['6'] = 0;
        }
      }

      const eqTargetName = '20L Rotary evaporator';
      const delSetToClear = new Set(['eq-007', 'eq-7', '7', eqTargetName.toLowerCase()]);
      if (Array.isArray(state.deletedEquipmentIds)) {
        state.deletedEquipmentIds = state.deletedEquipmentIds.filter(x => !delSetToClear.has(String(x || '').trim().toLowerCase()));
      }
      if (state.deletedEquipmentAt && typeof state.deletedEquipmentAt === 'object') {
        Object.keys(state.deletedEquipmentAt).forEach(k => {
          if (delSetToClear.has(String(k || '').trim().toLowerCase())) state.deletedEquipmentAt[k] = 0;
        });
      }

      const existingEq = state.equipments.find(e =>
        e && (
          String(e.name || '').trim().toLowerCase() === eqTargetName.toLowerCase() ||
          String(e.id || '').trim().toUpperCase() === 'EQ-007'
        )
      );

      if (existingEq) {
        existingEq.building_id = targetBld.id;
        existingEq.location = targetBld.name;
        if (!existingEq.name) existingEq.name = eqTargetName;
        existingEq.updatedAt = nowIso;
      } else {
        state.equipments.push({
          id: 'EQ-007',
          name: eqTargetName,
          building_id: targetBld.id,
          location: targetBld.name,
          model: '-',
          serial: 'RE-020',
          custodian: 'Ratchaniwan Jaemsaeng',
          updatedAt: nowIso
        });
      }
      state.equipment = state.equipments;
      state.patchesApplied = { ...(state.patchesApplied || {}), rotavap20L_p16_v1: (state.patchesApplied && state.patchesApplied.rotavap20L_p16_v1) || nowIso, rotavap20L_p16_v2: nowIso };
      return true;
    },

    cleanupTestDataV1(state) {
      if (!state || typeof state !== 'object') return false;
      if (state.patchesApplied && state.patchesApplied.cleanup_test_data_v1) return false;

      const nowMs = Date.now();
      const nowIso = new Date(nowMs).toISOString();
      const testEqNameRe = /^(Care Balance 900|Test Rotavap 50L( Pro)?|New Incubator)$/i;
      const testBldNameRe = /^(PP2_)?(Care Room X[12]|Room Test (Alpha|Beta))$/i;
      const testUserRe = /^(cp\.qa@lab\.com|qa\.tester@lab\.com)$/i;
      const testAuditRe = /Care Room X|Room Test (Alpha|Beta)|Care Balance 900|Test Rotavap 50L|Vendor Test Corp|Reporter QA|cp\.qa@lab\.com|qa\.tester@lab\.com/i;

      state.deletedEquipmentIds = Array.isArray(state.deletedEquipmentIds) ? [...state.deletedEquipmentIds] : [];
      state.deletedEquipmentAt = { ...(state.deletedEquipmentAt || {}) };
      const curEq = Array.isArray(state.equipments) ? state.equipments : (Array.isArray(state.equipment) ? state.equipment : []);
      const removedEqIds = ['EQ-092'];
      const cleanEq = curEq.filter(e => {
        if (!e) return false;
        const isTest = String(e.id || '').trim().toUpperCase() === 'EQ-092' || testEqNameRe.test(String(e.name || '').trim());
        if (isTest && e.id) removedEqIds.push(String(e.id).trim());
        return !isTest;
      });
      removedEqIds.forEach(rid => {
        this._eqIdVariants(rid).forEach(v => {
          if (!state.deletedEquipmentIds.includes(v)) state.deletedEquipmentIds.push(v);
          state.deletedEquipmentAt[v] = nowMs;
        });
      });
      state.equipments = cleanEq;
      state.equipment = cleanEq;

      state.deletedBuildingIds = Array.isArray(state.deletedBuildingIds) ? [...state.deletedBuildingIds] : [];
      state.deletedBuildingAt = { ...(state.deletedBuildingAt || {}) };
      const removedBldIds = ['1796781631344'];
      if (Array.isArray(state.buildings)) {
        state.buildings = state.buildings.filter(b => {
          if (!b) return false;
          const isTest = String(b.id) === '1796781631344' || testBldNameRe.test(String(b.name || '').trim());
          if (isTest && b.id !== undefined && b.id !== null) removedBldIds.push(String(b.id).trim());
          return !isTest;
        });
      }
      removedBldIds.forEach(bid => {
        if (!state.deletedBuildingIds.includes(bid)) state.deletedBuildingIds.push(bid);
        state.deletedBuildingAt[bid] = nowMs;
      });

      state.deletedUserIds = Array.isArray(state.deletedUserIds) ? [...state.deletedUserIds] : [];
      state.deletedUserAt = { ...(state.deletedUserAt || {}) };
      const removedUsrIds = [];
      if (Array.isArray(state.users)) {
        state.users = state.users.filter(u => {
          if (!u) return false;
          const isTest = testUserRe.test(String(u.username || '').trim());
          if (isTest && u.id) removedUsrIds.push(String(u.id).trim());
          return !isTest;
        });
      }
      removedUsrIds.forEach(uid => {
        if (!state.deletedUserIds.includes(uid)) state.deletedUserIds.push(uid);
        state.deletedUserAt[uid] = nowMs;
      });

      if (Array.isArray(state.technicians)) {
        const hadTestTech = state.technicians.some(t => /^Vendor Test Corp$/i.test(String(t || '').trim()));
        const cleanTechs = state.technicians.filter(t => t && !/^Vendor Test Corp$/i.test(String(t).trim()));
        const seenLower = new Set(cleanTechs.map(t => String(t).trim().toLowerCase()));
        let restoredFromRec = false;
        (state.records || []).forEach(r => {
          if (r && !r.deleted && Array.isArray(r.technicians)) {
            r.technicians.forEach(t => {
              const name = String(t || '').trim();
              if (name && !/^Vendor Test Corp$/i.test(name) && !seenLower.has(name.toLowerCase())) {
                seenLower.add(name.toLowerCase());
                cleanTechs.push(name);
                restoredFromRec = true;
              }
            });
          }
        });
        if (hadTestTech || restoredFromRec) {
          state.technicians = cleanTechs;
          state.techniciansUpdatedAt = nowIso;
        }
      }

      if (Array.isArray(state.reporters)) {
        const cleanReps = state.reporters.filter(r => r && !/^Reporter QA$/i.test(String(r).trim()));
        if (cleanReps.length !== state.reporters.length) {
          state.reporters = cleanReps;
          state.reportersUpdatedAt = nowIso;
        }
      }

      if (Array.isArray(state.auditLogs)) {
        state.auditLogs = state.auditLogs.filter(a => {
          if (!a) return false;
          if (String(a.id) === '1796781631344') return false;
          return !testAuditRe.test(String(a.details || ''));
        });
      }

      state.patchesApplied = { ...(state.patchesApplied || {}), cleanup_test_data_v1: nowIso };
      return true;
    },

    propagateEntityChange(state, type, payload = {}) {
      if (!state || typeof state !== 'object') return state;
      const nowIso = new Date().toISOString();
      const eqCI = (a, b) => !!a && !!b && String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

      if (type === 'location_rename') {
        const { id, oldName, newName } = payload;
        const sid = String(id || '').trim();
        (state.equipments || []).forEach(e => {
          if (!e) return;
          if ((sid && String(e.building_id) === sid) || eqCI(e.location, oldName) || eqCI(e.building, oldName)) {
            e.location = newName;
            if (e.building !== undefined) e.building = newName;
            e.updatedAt = nowIso;
          }
        });
        state.equipment = state.equipments || [];
        (state.records || []).forEach(r => {
          if (!r) return;
          const eqMatch = (state.equipments || []).find(e => e && (String(e.id) === String(r.equipment_id) || eqCI(e.name, r.equipment_name)));
          if (eqCI(r.building, oldName) || (sid && eqMatch && String(eqMatch.building_id) === sid)) {
            r.building = newName;
            r.updatedAt = nowIso;
          }
        });
        (state.bookings || []).forEach(b => {
          if (!b) return;
          if ((sid && String(b.building_id) === sid) || eqCI(b.location, oldName)) {
            b.location = newName;
            b.updatedAt = nowIso;
          }
        });
      } else if (type === 'location_delete') {
        const { id, oldName } = payload;
        const sid = String(id || '').trim();
        (state.equipments || []).forEach(e => {
          if (!e) return;
          if ((sid && String(e.building_id) === sid) || eqCI(e.location, oldName)) {
            e.building_id = '';
            e.location = '';
            if (e.building !== undefined) e.building = '';
            e.updatedAt = nowIso;
          }
        });
        state.equipment = state.equipments || [];
      } else if (type === 'equipment_update') {
        const { id, oldName, newName, buildingId, locationName, model } = payload;
        const sid = String(id || '').trim();
        (state.bookings || []).forEach(b => {
          if (!b) return;
          if ((sid && (String(b.eqId || '') === sid || String(b.equipmentId || '') === sid)) || eqCI(b.equipmentName || b.equipment, oldName)) {
            if (newName) { b.equipmentName = newName; b.equipment = newName; }
            if (buildingId !== undefined && buildingId !== '') b.building_id = buildingId;
            if (locationName) b.location = locationName;
            b.updatedAt = nowIso;
          }
        });
        (state.records || []).forEach(r => {
          if (!r) return;
          if ((sid && String(r.equipment_id || '') === sid) || eqCI(r.equipment_name, oldName)) {
            if (newName) r.equipment_name = newName;
            if (locationName) r.building = locationName;
            if (model && model !== '-') r.model = model;
            r.updatedAt = nowIso;
          }
        });
      } else if (type === 'user_update') {
        const { oldUsername, newUsername, oldName, newName } = payload;
        (state.bookings || []).forEach(b => {
          if (!b) return;
          let changed = false;
          if (newName && eqCI(b.user, oldName)) { b.user = newName; changed = true; }
          if (newName && eqCI(b.userName, oldName)) { b.userName = newName; changed = true; }
          if (newUsername && eqCI(b.user, oldUsername)) { b.user = newName || newUsername; changed = true; }
          if (newUsername && eqCI(b.userEmail, oldUsername)) { b.userEmail = newUsername; changed = true; }
          if (newUsername && eqCI(b.creatorUsername, oldUsername)) { b.creatorUsername = newUsername; changed = true; }
          if (changed) b.updatedAt = nowIso;
        });
        if (oldName && newName && oldName !== newName) {
          (state.equipments || []).forEach(e => {
            if (e && eqCI(e.custodian, oldName)) {
              e.custodian = newName;
              e.updatedAt = nowIso;
            }
          });
          state.equipment = state.equipments || [];
          if (Array.isArray(state.reporters)) {
            let repChanged = false;
            state.reporters = state.reporters.map(rep => {
              if (eqCI(rep, oldName)) { repChanged = true; return newName; }
              return rep;
            });
            if (repChanged) state.reportersUpdatedAt = nowIso;
          }
          (state.records || []).forEach(r => {
            if (r && eqCI(r.reporter, oldName)) {
              r.reporter = newName;
              r.updatedAt = nowIso;
            }
          });
        }
      } else if (type === 'provider_rename') {
        const { oldName, newName } = payload;
        (state.records || []).forEach(r => {
          if (r && Array.isArray(r.technicians) && r.technicians.some(t => eqCI(t, oldName))) {
            r.technicians = r.technicians.map(t => eqCI(t, oldName) ? newName : t);
            r.updatedAt = nowIso;
          }
        });
      } else if (type === 'reporter_rename') {
        const { oldName, newName } = payload;
        (state.records || []).forEach(r => {
          if (r && eqCI(r.reporter, oldName)) {
            r.reporter = newName;
            r.updatedAt = nowIso;
          }
        });
      }
      return state;
    },

    autoFinishExpiredBookings(state) {
      if (!state || typeof state !== 'object') return false;
      const nowMs = Date.now();
      const nowIso = new Date(nowMs).toISOString();
      let changed = false;

      if (Array.isArray(state.bookings)) {
        state.bookings.forEach(b => {
          if (!b || typeof b !== 'object') return;
          if (b.deleted || b.status === 'Deleted' || b.status === 'Cancelled') return;
          if (!b.end) return;
          const endDate = new Date(b.end);
          if (isNaN(endDate.getTime()) || endDate.getTime() > nowMs) return;

          const needsFinish = !b.finishDetails || (b.status !== 'Finished');
          if (needsFinish) {
            const startDate = new Date(b.start);
            if ((!b.durationMins || Number(b.durationMins) <= 0) && !isNaN(startDate.getTime())) {
              const diffMins = Math.round((endDate.getTime() - startDate.getTime()) / 60000);
              if (diffMins > 0) b.durationMins = diffMins;
            }
            b.status = 'Finished';
            if (!b.finishDetails) {
              b.finishDetails = {
                details: 'Auto-completed at scheduled end time',
                remarks: '',
                dynamicData: {},
                finishedAt: endDate.toISOString(),
                originalEnd: b.originalEnd || b.end,
                earlyReleased: false,
                autoFinished: true
              };
            }
            if (!Array.isArray(b.history)) b.history = [];
            const alreadyLogged = b.history.some(h => h && /Auto-Finished|Finished Usage/i.test(String(h.action || '')));
            if (!alreadyLogged) {
              b.history.push({
                action: 'Auto-Finished (Scheduled end time reached)',
                by: 'System',
                timestamp: endDate.toISOString()
              });
            }
            b.updatedAt = nowIso;
            changed = true;
          }
        });
      }

      if (Array.isArray(state.users)) {
        const activeBkIds = new Set(
          (state.bookings || [])
            .filter(b => b && !b.deleted && b.status !== 'Deleted' && b.status !== 'Cancelled' && !b.finishDetails && b.status !== 'Finished')
            .map(b => String(b.id).trim())
        );
        state.users.forEach(u => {
          if (u && Array.isArray(u.warnings) && u.warnings.length > 0) {
            const kept = u.warnings.filter(w => w && activeBkIds.has(String(w.bookingId || '').replace(/\s*\(Overdue\)$/i, '').trim()));
            if (kept.length !== u.warnings.length) {
              u.warnings = kept;
              u.updatedAt = nowIso;
              changed = true;
            }
          }
        });
      }

      return changed;
    },

    trackDeletedBuildingId(id) {
      if (id === undefined || id === null) return;
      const strId = String(id).trim();
      if (!strId) return;
      try {
        const state = this.getStateInternal();
        let deletedIds = Array.isArray(state.deletedBuildingIds) ? [...state.deletedBuildingIds] : [];
        if (!deletedIds.includes(strId)) {
          deletedIds.push(strId);
        }
        const deletedAt = { ...(state.deletedBuildingAt || {}) };
        deletedAt[strId] = Date.now();
        const curBuildings = state.buildings || [];
        const remaining = curBuildings.filter(b => b && String(b.id).trim() !== strId);
        const updated = {
          ...state,
          deletedBuildingIds: deletedIds,
          deletedBuildingAt: deletedAt,
          buildings: remaining
        };
        const saved = this.saveState(updated);
        if (typeof this.flushSync === 'function') {
          this.flushSync(true);
        }
        return saved;
      } catch (e) {
        console.warn("[LabStateBridge] trackDeletedBuildingId error:", e);
      }
    },

    isEquipmentDeleted(itemOrId, deletedIdsList) {
      if (!itemOrId || !Array.isArray(deletedIdsList) || deletedIdsList.length === 0) return false;
      const rawId = typeof itemOrId === 'object' ? String(itemOrId.id || '').trim() : String(itemOrId).trim();
      if (!rawId) return false;

      const lowerRaw = rawId.toLowerCase();
      for (let i = 0; i < deletedIdsList.length; i++) {
        const del = String(deletedIdsList[i] || '').trim();
        if (!del) continue;
        if (del.toLowerCase() === lowerRaw) return true;

        const m1 = lowerRaw.match(/^(?:eq-)?(\d+)$/);
        const m2 = del.toLowerCase().match(/^(?:eq-)?(\d+)$/);
        if (m1 && m2 && parseInt(m1[1], 10) === parseInt(m2[1], 10)) {
          return true;
        }
      }
      return false;
    },

    getEquipmentDeletedAt(itemOrId, deletedAtMap) {
      if (!itemOrId || !deletedAtMap || typeof deletedAtMap !== 'object') return 0;
      const rawId = typeof itemOrId === 'object' ? String(itemOrId.id || '').trim() : String(itemOrId).trim();
      if (!rawId) return 0;
      let maxTs = 0;
      this._eqIdVariants(rawId).forEach(v => {
        const t = this._toMs(deletedAtMap[v]) || this._toMs(deletedAtMap[v.toLowerCase()]) || this._toMs(deletedAtMap[v.toUpperCase()]);
        if (t > maxTs) maxTs = t;
      });
      return maxTs;
    },

    deleteEquipment(id, name = '') {
      const targetId = String(id || '').trim();
      if (!targetId) return null;

      const state = this.getStateInternal();
      let deletedIds = Array.isArray(state.deletedEquipmentIds) ? [...state.deletedEquipmentIds] : [];
      const deletedAt = { ...(state.deletedEquipmentAt || {}) };
      const nowMs = Date.now();

      this._eqIdVariants(targetId).forEach(v => {
        if (!deletedIds.includes(v)) deletedIds.push(v);
        deletedAt[v] = nowMs;
      });

      const curEquip = state.equipments || state.equipment || [];
      const remainingEquip = curEquip.filter(e => !this.isEquipmentDeleted(e, deletedIds));

      const updated = {
        ...state,
        deletedEquipmentIds: deletedIds,
        deletedEquipmentAt: deletedAt,
        equipments: remainingEquip,
        equipment: remainingEquip
      };

      const saved = this.saveState(updated);
      if (typeof this.flushSync === 'function') {
        this.flushSync(true);
      }
      return saved;
    },

    unblockEquipment(id, name = '') {
      const targetId = String(id || '').trim();
      const targetNameLower = String(name || '').trim().toLowerCase();
      if (!targetId && !targetNameLower) return;
      try {
        const state = this.getStateInternal();
        let deletedIds = Array.isArray(state.deletedEquipmentIds) ? [...state.deletedEquipmentIds] : [];
        const deletedAt = { ...(state.deletedEquipmentAt || {}) };

        const idsToUnblock = new Set();
        if (targetId) this._eqIdVariants(targetId).forEach(v => idsToUnblock.add(v.toLowerCase()));
        if (targetNameLower) {
          idsToUnblock.add(targetNameLower);
          (SEED_DATA.equipments || []).forEach(se => {
            if (se && String(se.name || '').trim().toLowerCase() === targetNameLower) {
              this._eqIdVariants(se.id).forEach(v => idsToUnblock.add(v.toLowerCase()));
            }
          });
        }

        const shouldDrop = (raw) => {
          const d = String(raw || '').trim().toLowerCase();
          if (!d) return false;
          if (idsToUnblock.has(d)) return true;
          for (const v of this._eqIdVariants(d)) {
            if (idsToUnblock.has(v.toLowerCase())) return true;
          }
          return false;
        };

        deletedIds = deletedIds.filter(del => !shouldDrop(del));
        Object.keys(deletedAt).forEach(k => { if (shouldDrop(k)) deletedAt[k] = 0; });
        state.deletedEquipmentIds = deletedIds;
        state.deletedEquipmentAt = deletedAt;
        this.saveState(state, true);
      } catch (e) {
        console.warn("[LabStateBridge] unblockEquipment error:", e);
      }
    },

    deleteRecordById(id) {
      const state = this.getStateInternal();
      let deletedIds = Array.isArray(state.deletedRecordIds) ? [...state.deletedRecordIds] : [];
      const strId = String(id || '').trim();
      if (!strId) return state;
      if (!deletedIds.includes(strId)) {
        deletedIds.push(strId);
      }
      const curRecords = state.records || [];
      const remainingRecords = curRecords.filter(r => r && String(r.id).trim() !== strId);
      const updated = {
        ...state,
        deletedRecordIds: deletedIds,
        records: remainingRecords
      };
      const saved = this.saveState(updated);
      if (window.LabFirebase && typeof LabFirebase.isConfigured === 'function' && LabFirebase.isConfigured()) {
        try {
          if (typeof LabFirebase.deleteDocsBatch === 'function') {
            LabFirebase.deleteDocsBatch('lab_records', [strId]).catch(() => {});
          }
        } catch (e) { }
      }
      if (typeof this.flushSync === 'function') {
        this.flushSync(true);
      }
      return saved;
    },

    addAuditLog(action, details = '', userName = '') {
      try {
        let user = userName;
        if (!user && window.LabAuth && typeof LabAuth.getCurrentUser === 'function') {
          const u = LabAuth.getCurrentUser();
          if (u) user = u.name || u.username;
        }
        if (!user) user = 'Administrator';

        const state = this.getStateInternal();
        let logs = Array.isArray(state.auditLogs) ? [...state.auditLogs] : [];
        logs.unshift({
          id: Date.now(),
          timestamp: new Date().toISOString(),
          user: user,
          action: action,
          details: details
        });
        if (logs.length > 500) logs.length = 500;

        try {
          localStorage.setItem('carePlusAuditLog', JSON.stringify(logs));
        } catch (e) { }

        const saved = this.saveState({ ...state, auditLogs: logs });
        if (typeof this.flushSync === 'function') {
          this.flushSync();
        }
        return saved;
      } catch (e) {
        console.warn("[LabStateBridge] addAuditLog notice:", e);
        return null;
      }
    },

    deduplicateEquipments(list) {
      if (!Array.isArray(list)) return [];
      const result = [];
      const seenName = new Map();
      const seenId = new Map();

      list.forEach(item => {
        if (!item || typeof item !== 'object') return;
        const rawName = (item.name || '').trim();
        if (!rawName) return;
        const normName = rawName.toLowerCase();
        const rawId = String(item.id || '').trim();

        let existingIdx = seenName.has(normName)
          ? seenName.get(normName)
          : (rawId && seenId.has(rawId) ? seenId.get(rawId) : -1);

        if (existingIdx === -1 && rawId) {
          const numMatch = rawId.match(/^EQ-(\d+)$/i) || rawId.match(/^(\d+)$/);
          if (numMatch) {
            const targetNum = parseInt(numMatch[1], 10);
            existingIdx = result.findIndex(r => {
              const rId = String(r.id || '').trim();
              const rMatch = rId.match(/^EQ-(\d+)$/i) || rId.match(/^(\d+)$/);
              return rMatch && parseInt(rMatch[1], 10) === targetNum;
            });
          }
        }

        if (existingIdx !== -1) {
          const existing = result[existingIdx];
          const exTs = this._toMs(existing.updatedAt);
          const inTs = this._toMs(item.updatedAt);
          if (inTs > exTs) {
            const mergedNewer = {
              ...existing,
              ...item,
              id: existing.id || rawId,
              name: rawName || existing.name,
              building_id: item.building_id !== undefined ? item.building_id : existing.building_id,
              model: (item.model && item.model !== '') ? item.model : (existing.model || '-'),
              serial: (item.serial && item.serial !== '') ? item.serial : (existing.serial || 'N/A'),
              custodian: (item.custodian && item.custodian !== '') ? item.custodian : (existing.custodian || 'Admin'),
              fields: (Array.isArray(item.fields) && item.fields.length > 0) ? item.fields : (existing.fields || [])
            };
            result[existingIdx] = mergedNewer;
            seenName.set((mergedNewer.name || '').trim().toLowerCase(), existingIdx);
            seenId.set(String(mergedNewer.id), existingIdx);
            if (rawId) seenId.set(rawId, existingIdx);
            return;
          }
          if (!/^EQ-\d+$/i.test(existing.id) && /^EQ-\d+$/i.test(rawId)) {
            existing.id = rawId;
          } else if (!existing.id && rawId) {
            existing.id = rawId;
          }
          if (rawName && !existing.name) {
            existing.name = rawName;
          }
          if ((existing.building_id === undefined || existing.building_id === null || existing.building_id === '') && item.building_id !== undefined && item.building_id !== '') {
            existing.building_id = item.building_id;
          }
          if ((!existing.model || existing.model === '-') && (item.model && item.model !== '-')) {
            existing.model = item.model;
          }
          if ((!existing.serial || existing.serial === '-' || existing.serial === 'N/A') && (item.serial && item.serial !== '-' && item.serial !== 'N/A')) {
            existing.serial = item.serial;
          }
          if ((!existing.custodian || existing.custodian === '-' || existing.custodian === 'Admin') && (item.custodian && item.custodian !== '-' && item.custodian !== 'Admin')) {
            existing.custodian = item.custodian;
          }
          if (Array.isArray(item.fields) && item.fields.length > 0 && (!Array.isArray(existing.fields) || existing.fields.length === 0)) {
            existing.fields = item.fields;
          }
          seenId.set(String(existing.id), existingIdx);
          if (rawId) seenId.set(rawId, existingIdx);
        } else {
          let id = rawId;
          if (!id) {
            id = 'EQ-' + String(result.length + 1).padStart(3, '0');
          } else if (/^\d+$/.test(id)) {
            id = 'EQ-' + String(parseInt(id, 10)).padStart(3, '0');
          }
          const cleanItem = {
            ...item,
            id: id,
            name: rawName,
            building_id: item.building_id !== undefined ? item.building_id : (item.location_id !== undefined ? item.location_id : 5),
            model: (item.model && item.model !== '') ? item.model : '-',
            serial: (item.serial && item.serial !== '') ? item.serial : 'N/A',
            custodian: (item.custodian && item.custodian !== '') ? item.custodian : 'Admin'
          };
          const newIdx = result.length;
          result.push(cleanItem);
          seenName.set(normName, newIdx);
          seenId.set(String(cleanItem.id), newIdx);
          if (rawId) seenId.set(rawId, newIdx);
        }
      });

      return result;
    },

    _cachedRaw: null,
    _cachedState: null,
    _idbHydrated: false,

    getMergedState() {
      return this.getState();
    },

    _persistLocal(state) {
      const diskObj = { ...state };
      delete diskObj.poFilesDb;
      delete diskObj.user;
      delete diskObj.equipment;
      const idbPromise = LabPoStorage.saveAppState(diskObj);
      let serialized = null;
      try {
        serialized = JSON.stringify(diskObj);
        localStorage.setItem(STORAGE_KEY, serialized);
        this._cachedRaw = serialized;
      } catch (e) {

        try {
          const slim = {
            ...diskObj,
            _idbFull: true,
            bookings: (diskObj.bookings || []).slice(-200),
            records: (diskObj.records || []).slice(-200),
            auditLogs: (diskObj.auditLogs || []).slice(0, 100)
          };
          const slimStr = JSON.stringify(slim);
          localStorage.setItem(STORAGE_KEY, slimStr);
          this._cachedRaw = null;
        } catch (_) {
          this._cachedRaw = null;
        }
      }
      this._cachedState = state;
      return idbPromise;
    },

    async hydrateFromIDB() {
      if (this._idbHydrated) return this.getState();
      this._idbHydrated = true;
      try {
        const idbState = await LabPoStorage.loadAppState();
        if (!idbState || typeof idbState !== 'object') return this.getState();
        const cur = this.getState();
        const idbBk = Array.isArray(idbState.bookings) ? idbState.bookings.length : 0;
        const idbRec = Array.isArray(idbState.records) ? idbState.records.length : 0;
        const curBk = Array.isArray(cur.bookings) ? cur.bookings.length : 0;
        const curRec = Array.isArray(cur.records) ? cur.records.length : 0;
        if (cur._idbFull) {
          const merged = {
            ...cur,
            bookings: Array.isArray(idbState.bookings) && idbState.bookings.length > curBk ? idbState.bookings : cur.bookings,
            records: Array.isArray(idbState.records) && idbState.records.length > curRec ? idbState.records : cur.records,
            auditLogs: Array.isArray(idbState.auditLogs) && idbState.auditLogs.length > (cur.auditLogs || []).length ? idbState.auditLogs : cur.auditLogs,
            _idbFull: false
          };
          merged.equipment = merged.equipments || [];
          this._cachedState = merged;
          this._cachedRaw = null;
          window.dispatchEvent(new CustomEvent('labStateChange', { detail: merged }));
          return merged;
        }
      } catch (e) { }
      return this.getState();
    },

    getState() {
      try {
        if (this._cachedState && this._cachedRaw === null) {
          return this._cachedState;
        }
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw && raw === this._cachedRaw && this._cachedState) {
          return this._cachedState;
        }
        let state = raw ? JSON.parse(raw) : null;

        if (!state || typeof state !== 'object') {
          state = JSON.parse(JSON.stringify(SEED_DATA));
          this.ensureRotavap20LInP16(state);
          this.cleanupTestDataV1(state);
          this.saveState(state, true);
          return state;
        }

        let modified = false;

        const deletedUserIds = Array.isArray(state.deletedUserIds) ? state.deletedUserIds.map(x => String(x).trim()).filter(Boolean) : [];
        if (!Array.isArray(state.users) || (state.users.length === 0 && deletedUserIds.length === 0)) {
          state.users = JSON.parse(JSON.stringify(SEED_DATA.users));
          modified = true;
        } else {
          if (deletedUserIds.length > 0) {
            const beforeUserLen = state.users.length;
            state.users = state.users.filter(u => u && !deletedUserIds.includes(String(u.id).trim()));
            if (state.users.length !== beforeUserLen) modified = true;
          }
          state.users.forEach(u => { if (u && u.activeSession) { delete u.activeSession; modified = true; } });
        }

        const deletedBuildingIds = Array.isArray(state.deletedBuildingIds) ? state.deletedBuildingIds.map(x => String(x).trim()) : [];
        if (!Array.isArray(state.buildings) || (state.buildings.length === 0 && deletedBuildingIds.length === 0)) {
          state.buildings = JSON.parse(JSON.stringify(SEED_DATA.buildings));
          modified = true;
        } else {
          const beforeBldLen = state.buildings.length;
          if (deletedBuildingIds.length > 0) {
            state.buildings = state.buildings.filter(b => b && !deletedBuildingIds.includes(String(b.id).trim()));
            if (state.buildings.length !== beforeBldLen) {
              modified = true;
            }
          }

          state.buildings.forEach(b => {
            if (!b || !b.name) return;
            const trimmed = this.normalizeBuildingName(b.name);
            if (trimmed !== b.name) {
              b.name = trimmed;
              modified = true;
            }
          });
        }

        let eqList = state.equipments || state.equipment;
        if (!Array.isArray(eqList) || (eqList.length === 0 && (!Array.isArray(state.deletedEquipmentIds) || state.deletedEquipmentIds.length === 0))) {
          eqList = JSON.parse(JSON.stringify(SEED_DATA.equipments));
          modified = true;
        }

        const origCount = eqList.length;
        eqList = this.deduplicateEquipments(eqList);

        if (Array.isArray(state.deletedEquipmentIds) && state.deletedEquipmentIds.length > 0) {
          const beforeLen = eqList.length;
          eqList = eqList.filter(e => !this.isEquipmentDeleted(e, state.deletedEquipmentIds));
          if (eqList.length !== beforeLen) {
            modified = true;
          }
        }

        eqList.forEach((e, idx) => {
          if (!e || typeof e !== 'object') return;
          if (!e.id) e.id = 'EQ-' + String(idx + 1).padStart(3, '0');
          else e.id = String(e.id);
          if (!e.model) e.model = '-';
          if (!e.serial) e.serial = 'N/A';
          if (!e.custodian) e.custodian = 'Admin';
        });
        state.equipments = eqList;
        state.equipment = eqList;

        if (!Array.isArray(state.records)) {
          state.records = JSON.parse(JSON.stringify(SEED_DATA.records || []));
          modified = true;
        }
        if (!Array.isArray(state.technicians) || (state.technicians.length === 0 && !state.techniciansUpdatedAt)) {
          state.technicians = JSON.parse(JSON.stringify(SEED_DATA.technicians));
          modified = true;
        }
        if (!Array.isArray(state.reporters) || (state.reporters.length === 0 && !state.reportersUpdatedAt)) {
          state.reporters = JSON.parse(JSON.stringify(SEED_DATA.reporters));
          modified = true;
        }
        if (!Array.isArray(state.bookings)) {
          state.bookings = JSON.parse(JSON.stringify(SEED_DATA.bookings || []));
          modified = true;
        }
        if (!Array.isArray(state.auditLogs) || state.auditLogs.length === 0) {
          try {
            const legacyAudit = localStorage.getItem('carePlusAuditLog');
            if (legacyAudit) {
              const parsed = JSON.parse(legacyAudit);
              if (Array.isArray(parsed) && parsed.length > 0) {
                state.auditLogs = parsed;
                modified = true;
              }
            }
          } catch (e) { }
          if (!Array.isArray(state.auditLogs) || state.auditLogs.length === 0) {
            state.auditLogs = JSON.parse(JSON.stringify(SEED_DATA.auditLogs || []));
            modified = true;
          }
        }

        if (this.ensureRotavap20LInP16(state)) {
          eqList = state.equipments || [];
          modified = true;
        }
        if (this.cleanupTestDataV1(state)) {
          eqList = state.equipments || [];
          modified = true;
        }

        if (!Array.isArray(state.deletedBookingIds)) state.deletedBookingIds = [];
        if (Array.isArray(state.bookings)) {
          const delBkSet = new Set(state.deletedBookingIds.map(x => String(x || '').trim()).filter(Boolean));
          const bkMap = new Map();
          state.bookings.forEach(b => {
            if (!b || typeof b !== 'object' || b.id === undefined || b.id === null) return;
            const idStr = String(b.id).trim();
            b.id = idStr;
            if (delBkSet.has(idStr)) {
              if (!b.deleted || b.status !== 'Deleted') {
                b.deleted = true;
                b.status = 'Deleted';
                modified = true;
              }
            }
            if (bkMap.has(idStr)) {
              modified = true;
              const prev = bkMap.get(idStr);
              const prevTs = prev.updatedAt ? new Date(prev.updatedAt).getTime() : 0;
              const curTs = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
              if (curTs >= prevTs) bkMap.set(idStr, b);
            } else {
              bkMap.set(idStr, b);
            }
          });
          if (bkMap.size !== state.bookings.length) {
            state.bookings = Array.from(bkMap.values());
            modified = true;
          }
        }

        if (!Array.isArray(state.deletedRecordIds)) state.deletedRecordIds = [];
        if (Array.isArray(state.records)) {
          const delRecSet = new Set(state.deletedRecordIds.map(x => String(x || '').trim()).filter(Boolean));
          const recMap = new Map();
          const beforeRecLen = state.records.length;
          state.records.forEach(r => {
            if (!r || typeof r !== 'object' || r.deleted) return;
            const idStr = String(r.id || r.__backendId || '').trim();
            if (!idStr || delRecSet.has(idStr)) return;
            r.id = idStr;
            if (recMap.has(idStr)) {
              const prev = recMap.get(idStr);
              const prevTs = prev.updatedAt ? new Date(prev.updatedAt).getTime() : 0;
              const curTs = r.updatedAt ? new Date(r.updatedAt).getTime() : 0;
              if (curTs >= prevTs) recMap.set(idStr, r);
            } else {
              recMap.set(idStr, r);
            }
          });
          state.records = Array.from(recMap.values());
          if (state.records.length !== beforeRecLen) modified = true;
        }

        state.bookings.forEach(b => {
          if (!b || typeof b !== 'object') return;
          if (b.id !== undefined && b.id !== null) b.id = String(b.id);
          let resolvedEqId = b.eqId || b.equipmentId;
          const targetId = String(resolvedEqId || '').trim();
          let match = null;

          if (targetId) {
            match = eqList.find(e => String(e.id).trim() === targetId);
            if (!match) {
              const numOnly = targetId.replace(/\D/g, '');
              if (numOnly) {
                match = eqList.find(e => String(e.id).replace(/\D/g, '') === numOnly);
              }
            }
          }

          if (!match) {
            const candName = (b.equipmentName || b.equipment || b.eqName || '').trim().toLowerCase();
            if (candName && candName !== 'unknown' && candName !== 'unknown equipment') {
              match = eqList.find(e => (e.name || '').trim().toLowerCase() === candName)
                || eqList.find(e => {
                  const en = (e.name || '').trim().toLowerCase();
                  return en.includes(candName) || candName.includes(en);
                });
            }
          }

          if (!match && typeof SEED_DATA !== 'undefined' && Array.isArray(SEED_DATA.equipments)) {
            if (targetId) {
              match = SEED_DATA.equipments.find(e => String(e.id).trim() === targetId);
              if (!match) {
                const numOnly = targetId.replace(/\D/g, '');
                if (numOnly) {
                  match = SEED_DATA.equipments.find(e => String(e.id).replace(/\D/g, '') === numOnly);
                }
              }
            }
            if (!match) {
              const candName = (b.equipmentName || b.equipment || b.eqName || '').trim().toLowerCase();
              if (candName && candName !== 'unknown' && candName !== 'unknown equipment') {
                match = SEED_DATA.equipments.find(e => (e.name || '').trim().toLowerCase() === candName);
              }
            }
            if (match && !this.isEquipmentDeleted(match, state.deletedEquipmentIds) && !eqList.some(e => String(e.id) === String(match.id))) {
              eqList.push(JSON.parse(JSON.stringify(match)));
              state.equipments = eqList;
              state.equipment = eqList;
              modified = true;
            } else if (match && this.isEquipmentDeleted(match, state.deletedEquipmentIds)) {
              match = null;
            }
          }

          if (match) {
            if (b.eqId !== String(match.id)) { b.eqId = String(match.id); modified = true; }
            if (b.equipmentId !== String(match.id)) { b.equipmentId = String(match.id); modified = true; }
            if (b.equipmentName !== match.name) { b.equipmentName = match.name; modified = true; }
            if (b.equipment !== match.name) { b.equipment = match.name; modified = true; }
            if (match.building_id && b.building_id !== match.building_id) { b.building_id = match.building_id; modified = true; }
          } else if (resolvedEqId) {
            if (!b.eqId) { b.eqId = String(resolvedEqId); modified = true; }
            if (!b.equipmentId) { b.equipmentId = String(resolvedEqId); modified = true; }
          }
        });

        if (this.autoFinishExpiredBookings(state)) {
          modified = true;
        }

        if (modified) {
          this._persistLocal(state);
        } else {
          this._cachedRaw = raw;
          this._cachedState = state;
        }

        return state;
      } catch (err) {
        console.error("LabStateBridge.getState error, restoring seed:", err);
        const fresh = JSON.parse(JSON.stringify(SEED_DATA));
        this._persistLocal(fresh);
        return fresh;
      }
    },

    _syncTimeout: null,
    _isSaving: false,
    flushSync(immediate = false) {
      if (this._syncTimeout) {
        clearTimeout(this._syncTimeout);
        this._syncTimeout = null;
      }
      if (window.LabFirebase && LabFirebase.isConfigured()) {
        if (immediate) {
          const current = this.getStateInternal();
          LabFirebase.syncToCloud(current, { forceFull: true });
        } else {
          this._syncTimeout = setTimeout(() => {
            this._syncTimeout = null;
            const current = this.getStateInternal();
            LabFirebase.syncToCloud(current);
          }, 300);
        }
      }
    },
    saveState(partialOrFull, skipCloud = false, isRemote = false, isRestore = false) {
      if (this._isSaving) {
        return this.getStateInternal();
      }
      this._isSaving = true;
      try {
        const current = this.getStateInternal();
        const merged = Object.assign({}, current, partialOrFull);

        let combinedDeleted = Array.from(new Set(
          (isRestore ? [] : (Array.isArray(current.deletedEquipmentIds) ? current.deletedEquipmentIds : []))
            .concat(Array.isArray(partialOrFull.deletedEquipmentIds) ? partialOrFull.deletedEquipmentIds : [])
            .map(x => String(x || '').trim())
            .filter(Boolean)
        ));

        const bookingDelFromItems = (Array.isArray(merged.bookings) ? merged.bookings : [])
          .filter(b => b && (b.deleted || b.status === 'Deleted'))
          .map(b => String(b.id || '').trim())
          .filter(Boolean);
        let combinedDeletedBookings = Array.from(new Set(
          (isRestore ? [] : (Array.isArray(current.deletedBookingIds) ? current.deletedBookingIds : []))
            .concat(Array.isArray(partialOrFull.deletedBookingIds) ? partialOrFull.deletedBookingIds : [])
            .concat(bookingDelFromItems)
            .map(x => String(x || '').trim())
            .filter(Boolean)
        ));
        merged.deletedBookingIds = combinedDeletedBookings;
        if (Array.isArray(merged.bookings)) {
          const delBkSet = new Set(combinedDeletedBookings);
          const bkMap = new Map();
          merged.bookings.forEach(b => {
            if (!b || b.id === undefined || b.id === null) return;
            const idStr = String(b.id).trim();
            b.id = idStr;
            if (delBkSet.has(idStr)) {
              b.deleted = true;
              b.status = 'Deleted';
            }
            if (bkMap.has(idStr)) {
              const prev = bkMap.get(idStr);
              const prevTs = prev.updatedAt ? new Date(prev.updatedAt).getTime() : 0;
              const curTs = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
              if (curTs >= prevTs) bkMap.set(idStr, b);
            } else {
              bkMap.set(idStr, b);
            }
          });
          merged.bookings = Array.from(bkMap.values());
        }
        this.autoFinishExpiredBookings(merged);

        const recordDelFromItems = (Array.isArray(merged.records) ? merged.records : [])
          .filter(r => r && r.deleted)
          .map(r => String(r.id || '').trim())
          .filter(Boolean);
        let combinedDeletedRecords = Array.from(new Set(
          (isRestore ? [] : (Array.isArray(current.deletedRecordIds) ? current.deletedRecordIds : []))
            .concat(Array.isArray(partialOrFull.deletedRecordIds) ? partialOrFull.deletedRecordIds : [])
            .concat(recordDelFromItems)
            .map(x => String(x || '').trim())
            .filter(Boolean)
        ));
        merged.deletedRecordIds = combinedDeletedRecords;
        if (Array.isArray(merged.records)) {
          const recMap = new Map();
          merged.records.forEach(r => {
            if (!r || r.deleted) return;
            const idStr = String(r.id || r.__backendId || '').trim();
            if (!idStr || combinedDeletedRecords.includes(idStr)) return;
            r.id = idStr;
            if (recMap.has(idStr)) {
              const prev = recMap.get(idStr);
              const prevTs = prev.updatedAt ? new Date(prev.updatedAt).getTime() : 0;
              const curTs = r.updatedAt ? new Date(r.updatedAt).getTime() : 0;
              if (curTs >= prevTs) recMap.set(idStr, r);
            } else {
              recMap.set(idStr, r);
            }
          });
          merged.records = Array.from(recMap.values());
        }

        let combinedDeletedBuildings = Array.from(new Set(
          (isRestore ? [] : (Array.isArray(current.deletedBuildingIds) ? current.deletedBuildingIds : []))
            .concat(Array.isArray(partialOrFull.deletedBuildingIds) ? partialOrFull.deletedBuildingIds : [])
            .map(x => String(x || '').trim())
            .filter(Boolean)
        ));
        const combinedDeletedBuildingAt = {
          ...(isRestore ? {} : (current.deletedBuildingAt || {})),
          ...(partialOrFull.deletedBuildingAt || {})
        };

        let targetBuildings = partialOrFull.buildings || merged.buildings;
        if (Array.isArray(targetBuildings)) {
          const explicitlyPresent = new Set();
          targetBuildings.forEach(b => {
            if (!b) return;
            if (b.id !== undefined && b.id !== null) explicitlyPresent.add(String(b.id).trim());
          });
          combinedDeletedBuildings = combinedDeletedBuildings.filter(del => !explicitlyPresent.has(del));
          explicitlyPresent.forEach(id => {
            if (Object.prototype.hasOwnProperty.call(combinedDeletedBuildingAt, id)) combinedDeletedBuildingAt[id] = 0;
          });
          merged.deletedBuildingIds = combinedDeletedBuildings;
          merged.deletedBuildingAt = combinedDeletedBuildingAt;

          let cleanBuildings = [];
          targetBuildings.forEach(b => {
            if (!b || combinedDeletedBuildings.includes(String(b.id).trim())) return;
            const copyB = Object.assign({}, b);
            if (copyB.name) copyB.name = this.normalizeBuildingName(copyB.name);
            cleanBuildings.push(copyB);
          });
          merged.buildings = cleanBuildings;
        } else {
          merged.deletedBuildingIds = combinedDeletedBuildings;
          merged.deletedBuildingAt = combinedDeletedBuildingAt;
          if (Array.isArray(merged.buildings)) {
            merged.buildings = merged.buildings.filter(b => b && !combinedDeletedBuildings.includes(String(b.id).trim()));
          }
        }

        const combinedDeletedEqAt = {
          ...(isRestore ? {} : (current.deletedEquipmentAt || {})),
          ...(partialOrFull.deletedEquipmentAt || {})
        };
        let targetEquip = partialOrFull.equipments || partialOrFull.equipment || merged.equipments || merged.equipment;
        if (Array.isArray(targetEquip)) {
          const explicitlyPresent = new Set();
          targetEquip.forEach(e => {
            if (!e) return;
            if (e.id) this._eqIdVariants(e.id).forEach(v => explicitlyPresent.add(v.toLowerCase()));
            if (e.name) {
              const nm = String(e.name).trim().toLowerCase();
              explicitlyPresent.add(nm);
              (SEED_DATA.equipments || []).forEach(se => {
                if (se && String(se.name || '').trim().toLowerCase() === nm) {
                  this._eqIdVariants(se.id).forEach(v => explicitlyPresent.add(v.toLowerCase()));
                }
              });
            }
          });

          const isExplicit = (raw) => {
            const lowerDel = String(raw || '').trim().toLowerCase();
            if (!lowerDel) return false;
            if (explicitlyPresent.has(lowerDel)) return true;
            for (const v of this._eqIdVariants(lowerDel)) {
              if (explicitlyPresent.has(v.toLowerCase())) return true;
            }
            return false;
          };

          combinedDeleted = combinedDeleted.filter(del => !isExplicit(del));
          Object.keys(combinedDeletedEqAt).forEach(k => { if (isExplicit(k)) combinedDeletedEqAt[k] = 0; });
          merged.deletedEquipmentIds = combinedDeleted;
          merged.deletedEquipmentAt = combinedDeletedEqAt;

          targetEquip = this.deduplicateEquipments(targetEquip);
          if (combinedDeleted.length > 0) {
            targetEquip = targetEquip.filter(e => !this.isEquipmentDeleted(e, combinedDeleted));
          }
          merged.equipments = targetEquip;
          merged.equipment = targetEquip;
        } else {
          merged.deletedEquipmentIds = combinedDeleted;
          merged.deletedEquipmentAt = combinedDeletedEqAt;
        }

        let combinedDeletedUsers = Array.from(new Set(
          (isRestore ? [] : (Array.isArray(current.deletedUserIds) ? current.deletedUserIds : []))
            .concat(Array.isArray(partialOrFull.deletedUserIds) ? partialOrFull.deletedUserIds : [])
            .map(x => String(x || '').trim())
            .filter(Boolean)
        ));
        const combinedDeletedUserAt = {
          ...(isRestore ? {} : (current.deletedUserAt || {})),
          ...(partialOrFull.deletedUserAt || {})
        };
        let targetUsers = partialOrFull.users || merged.users;
        if (Array.isArray(targetUsers)) {
          const explicitlyPresentUsers = new Set();
          targetUsers.forEach(u => {
            if (u && u.id !== undefined && u.id !== null) explicitlyPresentUsers.add(String(u.id).trim());
          });
          combinedDeletedUsers = combinedDeletedUsers.filter(del => !explicitlyPresentUsers.has(del));
          explicitlyPresentUsers.forEach(id => {
            if (Object.prototype.hasOwnProperty.call(combinedDeletedUserAt, id)) combinedDeletedUserAt[id] = 0;
          });
          merged.deletedUserIds = combinedDeletedUsers;
          merged.deletedUserAt = combinedDeletedUserAt;
          merged.users = targetUsers.filter(u => u && !combinedDeletedUsers.includes(String(u.id).trim()));
        } else {
          merged.deletedUserIds = combinedDeletedUsers;
          merged.deletedUserAt = combinedDeletedUserAt;
        }

        delete merged.poFilesDb;
        delete merged.user;

        this._lastPersistPromise = this._persistLocal(merged);

        if (!isRemote) {
          try {
            window.dispatchEvent(new CustomEvent('labStateChange', { detail: merged }));
          } catch (e) { }
        }

        if (typeof BroadcastChannel !== 'undefined') {
          try {
            if (!this._bc) this._bc = new BroadcastChannel('lab_state_sync');
            this._bc.postMessage({ type: 'state_updated' });
          } catch (e) { }
        }

        if (!skipCloud && window.LabFirebase && LabFirebase.isConfigured()) {
          if (this._syncTimeout) clearTimeout(this._syncTimeout);
          this._syncTimeout = setTimeout(() => {
            LabFirebase.syncToCloud(merged);
          }, 250);
        }

        return merged;
      } catch (err) {
        console.error("LabStateBridge.saveState error:", err);
        return null;
      } finally {
        this._isSaving = false;
      }
    },

    saveStateFromRemote(remoteData) {
      return this.saveState(remoteData, true, true);
    },

    getStateInternal() {
      if (this._cachedState) return this._cachedState;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(SEED_DATA));
      } catch (e) {
        return JSON.parse(JSON.stringify(SEED_DATA));
      }
    },

    listen(callback) {
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY || e.key === 'labUserSession') {
          callback(this.getState(), e.key);
        }
      });
      window.addEventListener('labStateChange', (e) => {
        if (this._isSaving) return;
        const state = (e && e.detail) ? e.detail : this.getState();
        callback(state, STORAGE_KEY);
      });
      if (typeof BroadcastChannel !== 'undefined') {
        try {
          if (!this._bc) this._bc = new BroadcastChannel('lab_state_sync');
          this._bc.onmessage = (msg) => {
            if (msg && msg.data && msg.data.type === 'state_updated') {
              if (this._isSaving) return;
              callback(this.getState(), STORAGE_KEY);
            }
          };
        } catch (e) { }
      }
    },

    async buildCombinedBackupPayload() {
      await this.hydrateFromIDB();
      const state = JSON.parse(JSON.stringify(this.getState()));
      let poFilesDb = await LabPoStorage.getAll();

      if (poFilesDb && typeof poFilesDb === 'object') {
        for (const fList of Object.values(poFilesDb)) {
          if (!Array.isArray(fList)) continue;
          for (let i = 0; i < fList.length; i++) {
            const f = fList[i];
            if (f && f.data && !f.compressed) {
              const comp = await LabCompressor.compressDataUrl(f.data, f.name);
              fList[i] = {
                name: f.name, compressed: comp.compressed, format: comp.format,
                mimeType: comp.mimeType, origSize: comp.origSize, compSize: comp.compSize,
                ratio: comp.ratio, data: comp.data
              };
            }
          }
        }
      }

      if (window.LabFirebase && LabFirebase.isConfigured() && navigator.onLine !== false) {
        try {
          const withTimeout = (p, ms = 6000) => Promise.race([
            p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))
          ]);
          const cloudState = await withTimeout(LabFirebase.fetchStateFromCloud());
          if (cloudState) {
            const mergeDel = (a, b) => Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])].map(x => String(x || '').trim()).filter(Boolean)));
            state.deletedBookingIds = mergeDel(state.deletedBookingIds, cloudState.deletedBookingIds);
            state.deletedRecordIds = mergeDel(state.deletedRecordIds, cloudState.deletedRecordIds);
            state.deletedBuildingIds = mergeDel(state.deletedBuildingIds, cloudState.deletedBuildingIds);
            state.deletedEquipmentIds = mergeDel(state.deletedEquipmentIds, cloudState.deletedEquipmentIds);
            state.deletedUserIds = mergeDel(state.deletedUserIds, cloudState.deletedUserIds);

            if (Array.isArray(cloudState.bookings) && cloudState.bookings.length > 0) {
              const bkMap = new Map((state.bookings || []).map(b => [String(b.id), b]));
              cloudState.bookings.forEach(cb => {
                if (!cb || cb.id == null) return;
                const k = String(cb.id);
                const loc = bkMap.get(k);
                if (!loc || LabFirebase._parseTime(cb.updatedAt) > LabFirebase._parseTime(loc.updatedAt)) bkMap.set(k, cb);
              });
              state.bookings = Array.from(bkMap.values());
            }
            if (Array.isArray(cloudState.records) && cloudState.records.length > 0) {
              const delRecSet = new Set(state.deletedRecordIds);
              const recMap = new Map((state.records || []).filter(r => r && !r.deleted && !delRecSet.has(String(r.id))).map(r => [String(r.id), r]));
              cloudState.records.forEach(cr => {
                if (!cr || cr.id == null || cr.deleted || delRecSet.has(String(cr.id))) return;
                const k = String(cr.id);
                const loc = recMap.get(k);
                if (!loc || LabFirebase._parseTime(cr.updatedAt) > LabFirebase._parseTime(loc.updatedAt)) recMap.set(k, cr);
              });
              state.records = Array.from(recMap.values());
            }
            const cloudEquip = Array.isArray(cloudState.equipments) ? cloudState.equipments : (Array.isArray(cloudState.equipment) ? cloudState.equipment : null);
            if (cloudEquip && cloudEquip.length > 0) {
              const eqMap = new Map();
              (state.equipments || []).filter(e => e && !this.isEquipmentDeleted(e, state.deletedEquipmentIds)).forEach(e => eqMap.set(String(e.id), e));
              cloudEquip.filter(e => e && !this.isEquipmentDeleted(e, state.deletedEquipmentIds)).forEach(ce => {
                const k = String(ce.id);
                const loc = eqMap.get(k);
                if (!loc || LabFirebase._parseTime(ce.updatedAt) > LabFirebase._parseTime(loc.updatedAt)) eqMap.set(k, ce);
              });
              state.equipments = this.deduplicateEquipments(Array.from(eqMap.values()));
            }
            if (Array.isArray(cloudState.buildings) && cloudState.buildings.length > 0) {
              const delBld = new Set(state.deletedBuildingIds);
              const bMap = new Map((state.buildings || []).filter(b => b && !delBld.has(String(b.id))).map(b => [String(b.id), b]));
              cloudState.buildings.filter(b => b && !delBld.has(String(b.id))).forEach(cb => {
                const k = String(cb.id);
                const loc = bMap.get(k);
                if (!loc || LabFirebase._parseTime(cb.updatedAt) > LabFirebase._parseTime(loc.updatedAt)) bMap.set(k, cb);
              });
              state.buildings = Array.from(bMap.values());
            }
            if (Array.isArray(cloudState.users) && cloudState.users.length > 0) {
              const delUsr = new Set(state.deletedUserIds);
              const uKey = (u) => String(u.id || u.username || '').toLowerCase();
              const uMap = new Map((state.users || []).filter(u => u && !delUsr.has(String(u.id))).map(u => [uKey(u), u]));
              cloudState.users.filter(u => u && !delUsr.has(String(u.id))).forEach(cu => {
                const k = uKey(cu);
                const loc = uMap.get(k);
                if (!loc || LabFirebase._parseTime(cu.updatedAt) > LabFirebase._parseTime(loc.updatedAt)) uMap.set(k, cu);
              });
              state.users = Array.from(uMap.values());
            }
            if (Array.isArray(cloudState.technicians) && LabFirebase._parseTime(cloudState.techniciansUpdatedAt) > LabFirebase._parseTime(state.techniciansUpdatedAt)) {
              state.technicians = cloudState.technicians;
              state.techniciansUpdatedAt = cloudState.techniciansUpdatedAt;
            }
            if (Array.isArray(cloudState.reporters) && LabFirebase._parseTime(cloudState.reportersUpdatedAt) > LabFirebase._parseTime(state.reportersUpdatedAt)) {
              state.reporters = cloudState.reporters;
              state.reportersUpdatedAt = cloudState.reportersUpdatedAt;
            }
            if (Array.isArray(cloudState.auditLogs) && cloudState.auditLogs.length > 0) {
              const audMap = new Map();
              (state.auditLogs || []).forEach(a => { if (a && a.id) audMap.set(String(a.id), a); });
              cloudState.auditLogs.forEach(a => { if (a && a.id) audMap.set(String(a.id), a); });
              state.auditLogs = Array.from(audMap.values()).sort((x, y) => new Date(y.timestamp) - new Date(x.timestamp));
            }
          }
          const cloudAttachments = await withTimeout(LabFirebase.fetchAllAttachmentsFromCloud(), 12000);
          poFilesDb = { ...cloudAttachments, ...poFilesDb };
        } catch (e) {
          console.warn("[LabStateBridge] Offline/cloud merge skipped for backup:", e.message || e);
        }
      }

      const currentUser = LabAuth.getCurrentUser();
      const exportEquipments = this.deduplicateEquipments(state.equipments || state.equipment || []).map(eq => ({
        ...eq,
        id: String(eq.id),
        name: eq.name || '',
        model: (eq.model !== undefined && eq.model !== null && String(eq.model).trim() !== '') ? String(eq.model).trim() : '-',
        building_id: eq.building_id !== undefined ? eq.building_id : (eq.location_id !== undefined ? eq.location_id : ''),
        serial: eq.serial || '-',
        custodian: eq.custodian || '-'
      }));

      const auditData = (Array.isArray(state.auditLogs) && state.auditLogs.length > 0)
        ? state.auditLogs
        : (() => { try { return JSON.parse(localStorage.getItem('carePlusAuditLog') || '[]'); } catch { return []; } })();

      const attachmentRecords = Object.keys(poFilesDb || {}).length;
      return {
        metadata: {
          system: "Lab Book+ & Lab Care+ Unified Enterprise",
          version: "2.3-unified",
          exportedAt: new Date().toISOString(),
          exportedBy: currentUser ? currentUser.username : 'admin',
          totalUsers: (state.users || []).length,
          totalBuildings: (state.buildings || []).length,
          totalEquipments: exportEquipments.length,
          totalProviders: (state.technicians || []).length,
          totalReporters: (state.reporters || []).length,
          totalBookings: (state.bookings || []).length,
          totalRecords: (state.records || []).length,
          totalAuditLogs: auditData.length,
          totalAttachmentRecords: attachmentRecords,
          attachmentsCompressed: true
        },
        users: state.users || [],
        buildings: state.buildings || [],
        equipments: exportEquipments,
        technicians: state.technicians || [],
        reporters: state.reporters || [],
        timeSlots: state.timeSlots || [],
        dynamicFields: state.dynamicFields || {},
        settings: state.settings || {},
        bookings: state.bookings || [],
        records: state.records || [],
        auditLogs: auditData,
        deletedBookingIds: state.deletedBookingIds || [],
        deletedRecordIds: state.deletedRecordIds || [],
        deletedBuildingIds: state.deletedBuildingIds || [],
        deletedBuildingAt: state.deletedBuildingAt || {},
        deletedEquipmentIds: state.deletedEquipmentIds || [],
        deletedEquipmentAt: state.deletedEquipmentAt || {},
        deletedUserIds: state.deletedUserIds || [],
        deletedUserAt: state.deletedUserAt || {},
        patchesApplied: state.patchesApplied || {},
        techniciansUpdatedAt: state.techniciansUpdatedAt || null,
        reportersUpdatedAt: state.reportersUpdatedAt || null,
        poFilesDb: poFilesDb || {}
      };
    },

    async exportCombinedBackup() {
      try {
        const backupPayload = await this.buildCombinedBackupPayload();
        const attachmentRecords = Object.keys(backupPayload.poFilesDb || {}).length;
        const blob = new Blob([JSON.stringify(backupPayload)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `LabSuite_Unified_Backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        LabAlert.toast('success', `Backup saved (${backupPayload.bookings.length} bookings, ${backupPayload.records.length} records, ${backupPayload.equipments.length} equipment, ${attachmentRecords} attachment sets).`);
        return true;
      } catch (err) {
        console.error("exportCombinedBackup error:", err);
        LabAlert.error('Failed to create backup file.', 'Backup Failed');
        return false;
      }
    },

    async importCombinedBackup(fileOrJson, onSuccess, opts = {}) {
      try {
        if (!opts.skipAuth && window.LabAuth && !LabAuth.isAdmin()) {
          LabAlert.error('Only Administrators can import backup files.', 'Access Denied');
          return false;
        }
        let payload = null;
        if (typeof fileOrJson === 'string') {
          payload = JSON.parse(fileOrJson);
        } else if (fileOrJson instanceof File) {
          payload = JSON.parse(await fileOrJson.text());
        } else if (typeof fileOrJson === 'object' && fileOrJson !== null) {
          payload = fileOrJson;
        } else {
          throw new Error("Invalid file format");
        }

        const hasUsers = payload.users && (Array.isArray(payload.users) || typeof payload.users === 'object');
        const hasEquip = Array.isArray(payload.equipments) || Array.isArray(payload.equipment);
        const hasRecords = Array.isArray(payload.records);
        const hasBookings = Array.isArray(payload.bookings);
        const hasBuildings = Array.isArray(payload.buildings);
        if (!hasUsers && !hasEquip && !hasRecords && !hasBookings && !hasBuildings) {
          throw new Error("JSON file structure is not a valid Lab Suite backup");
        }

        if (!opts.skipConfirm && window.LabAlert && typeof LabAlert.confirm === 'function') {
          const bkCnt = Array.isArray(payload.bookings) ? payload.bookings.length : 0;
          const recCnt = Array.isArray(payload.records) ? payload.records.length : 0;
          const eqCnt = Array.isArray(payload.equipments || payload.equipment) ? (payload.equipments || payload.equipment).length : 0;
          const bldCnt = Array.isArray(payload.buildings) ? payload.buildings.length : 0;
          const usrCnt = Array.isArray(payload.users) ? payload.users.length : (payload.users ? Object.keys(payload.users).length : 0);
          const attCnt = payload.poFilesDb ? Object.keys(payload.poFilesDb).length : 0;
          const expDate = payload.metadata?.exportedAt ? new Date(payload.metadata.exportedAt).toLocaleString('en-US') : 'Unknown date';
          const ok = await LabAlert.confirm({
            title: 'Restore Unified Backup?',
            html: `<div style="text-align:left;font-size:0.85rem;line-height:1.6;">
              <p>This will replace data across <strong>both MPIR Lab Book+ and Lab Care+</strong> with this backup:</p>
              <ul style="margin:0.5rem 0 0 1.25rem;list-style:disc;">
                <li>Exported: <strong>${escapeHtml(expDate)}</strong></li>
                <li>Users: <strong>${usrCnt}</strong> · Locations: <strong>${bldCnt}</strong> · Equipment: <strong>${eqCnt}</strong></li>
                <li>Bookings: <strong>${bkCnt}</strong> · Care+ Records: <strong>${recCnt}</strong> · PO Attachments: <strong>${attCnt}</strong></li>
              </ul>
            </div>`,
            icon: 'warning',
            confirmText: 'Restore Backup',
            cancelText: 'Cancel',
            confirmColor: '#0F766E'
          });
          if (!ok) return false;
        }

        const currentState = this.getState();

        let importedUsers = [];
        if (Array.isArray(payload.users)) {
          importedUsers = payload.users;
        } else if (payload.users && typeof payload.users === 'object') {
          importedUsers = Object.entries(payload.users).map(([k, v], idx) => ({
            id: v.id || ('U-' + String(idx + 1).padStart(3, '0')),
            username: k,
            password: v.password || 'user123',
            role: v.role || 'user',
            name: v.name || k.split('@')[0]
          }));
        } else {
          importedUsers = currentState.users || [];
        }

        const rawEquip = payload.equipments || payload.equipment;
        const importedEquip = this.deduplicateEquipments(
          Array.isArray(rawEquip) ? rawEquip : (currentState.equipments || [])
        );

        const rawBuildings = Array.isArray(payload.buildings) ? payload.buildings : (currentState.buildings || []);
        const importedBuildings = rawBuildings.map(b => {
          if (!b) return b;
          const copy = { ...b };
          if (copy.name) copy.name = this.normalizeBuildingName(copy.name);
          return copy;
        });

        const importedBookings = hasBookings ? payload.bookings : (currentState.bookings || []);
        const importedRecords = hasRecords ? payload.records : (currentState.records || []);
        const importedAudit = Array.isArray(payload.auditLogs)
          ? payload.auditLogs
          : (Array.isArray(payload.carePlusAuditLog) ? payload.carePlusAuditLog : (currentState.auditLogs || []));

        const activeBkIds = new Set(importedBookings.filter(b => b && !b.deleted && b.status !== 'Deleted').map(b => String(b.id).trim()));
        const activeRecIds = new Set(importedRecords.filter(r => r && !r.deleted).map(r => String(r.id).trim()));
        const activeBldIds = new Set(importedBuildings.filter(Boolean).map(b => String(b.id).trim()));
        const activeUsrIds = new Set(importedUsers.filter(Boolean).map(u => String(u.id).trim()));
        const importedDelBookings = (Array.isArray(payload.deletedBookingIds) ? payload.deletedBookingIds : []).filter(id => !activeBkIds.has(String(id).trim()));
        const importedDelRecords = (Array.isArray(payload.deletedRecordIds) ? payload.deletedRecordIds : []).filter(id => !activeRecIds.has(String(id).trim()));
        const importedDelBuildings = (Array.isArray(payload.deletedBuildingIds) ? payload.deletedBuildingIds : []).filter(id => !activeBldIds.has(String(id).trim()));
        const importedDelUsers = (Array.isArray(payload.deletedUserIds) ? payload.deletedUserIds : []).filter(id => !activeUsrIds.has(String(id).trim()));
        const importedDelEquips = (Array.isArray(payload.deletedEquipmentIds) ? payload.deletedEquipmentIds : []).filter(id => !importedEquip.some(e => this.isEquipmentDeleted(e, [id])));

        const newState = {
          ...currentState,
          users: importedUsers,
          equipments: importedEquip,
          equipment: importedEquip,
          buildings: importedBuildings,
          technicians: Array.isArray(payload.technicians) ? payload.technicians : (currentState.technicians || []),
          reporters: Array.isArray(payload.reporters) ? payload.reporters : (currentState.reporters || []),
          timeSlots: Array.isArray(payload.timeSlots) ? payload.timeSlots : (currentState.timeSlots || []),
          dynamicFields: payload.dynamicFields || currentState.dynamicFields || {},
          settings: payload.settings || currentState.settings || {},
          bookings: importedBookings,
          records: importedRecords,
          auditLogs: importedAudit,
          deletedBookingIds: importedDelBookings,
          deletedRecordIds: importedDelRecords,
          deletedBuildingIds: importedDelBuildings,
          deletedBuildingAt: payload.deletedBuildingAt || {},
          deletedEquipmentIds: importedDelEquips,
          deletedEquipmentAt: payload.deletedEquipmentAt || {},
          deletedUserIds: importedDelUsers,
          deletedUserAt: payload.deletedUserAt || {},
          patchesApplied: { ...(currentState.patchesApplied || {}), ...(payload.patchesApplied || {}) },
          techniciansUpdatedAt: payload.techniciansUpdatedAt || new Date().toISOString(),
          reportersUpdatedAt: payload.reportersUpdatedAt || new Date().toISOString()
        };

        const savedState = this.saveState(newState, true, false, true) || newState;
        if (this._lastPersistPromise) await this._lastPersistPromise;

        const poFiles = payload.poFilesDb || payload.poFiles;
        let skippedCloudPo = 0;
        if (poFiles && typeof poFiles === 'object') {
          await LabPoStorage.clearFiles();
          if (Object.keys(poFiles).length > 0) {
            await LabPoStorage.saveMany(poFiles);
          }
          if (window.LabFirebase && LabFirebase.isConfigured() && navigator.onLine !== false) {
            for (const [rid, fList] of Object.entries(poFiles)) {
              if (Array.isArray(fList) && fList.length > 0) {
                const ok = await LabFirebase.syncAttachmentToCloud(rid, fList, true);
                if (!ok) skippedCloudPo++;
              }
            }
          }
        }

        if (window.LabFirebase && LabFirebase.isConfigured() && navigator.onLine !== false) {
          try {
            const remoteSnap = await LabFirebase.fetchStateFromCloud();
            if (remoteSnap) {
              const keepBkIds = new Set((savedState.bookings || []).map(b => String(b.id).trim()));
              const keepRecIds = new Set((savedState.records || []).map(r => String(r.id).trim()));
              const staleBkIds = (remoteSnap.bookings || []).map(b => String(b.id).trim()).filter(id => id && !keepBkIds.has(id));
              const staleRecIds = (remoteSnap.records || []).map(r => String(r.id).trim()).filter(id => id && !keepRecIds.has(id));
              if (staleBkIds.length > 0) await LabFirebase.deleteDocsBatch('lab_bookings', staleBkIds);
              if (staleRecIds.length > 0) await LabFirebase.deleteDocsBatch('lab_records', staleRecIds);
            }
          } catch (e) {
            console.warn("[LabStateBridge] Remote stale doc cleanup skipped:", e);
          }
          await LabFirebase.syncToCloud(savedState, { forceFull: true });
        }

        LabHaptic.success();
        try { localStorage.setItem('carePlusAuditLog', JSON.stringify(importedAudit)); } catch (e) { }

        const warnSuffix = skippedCloudPo > 0 ? ` (${skippedCloudPo} oversized attachment set(s) kept locally only)` : '';
        LabAlert.toast('success', `Imported ${savedState.bookings.length} bookings, ${savedState.records.length} records & ${savedState.equipments.length} equipment${warnSuffix}`);

        if (typeof onSuccess === 'function') {
          await onSuccess(savedState);
        } else {
          setTimeout(() => location.reload(), 600);
        }
        return true;
      } catch (err) {
        console.error("importCombinedBackup error:", err);
        LabAlert.error(`Error: ${err.message || 'Invalid file structure'}`, 'Import Failed');
        return false;
      }
    },

    getCutoffDate(period) {
      const now = Date.now();
      const day = 24 * 60 * 60 * 1000;
      const days = { '1_month': 30, '3_months': 90, '6_months': 180, '1_year': 365, '2_years': 730 }[period];
      if (days) return new Date(now - days * day);
      if (period === 'all_user_records') return new Date(now + 100 * 365 * day);
      return null;
    },

    previewPurgeCount(period) {
      const cutoff = this.getCutoffDate(period);
      if (!cutoff) return { bookingsToPurge: 0, recordsToPurge: 0 };

      const state = this.getState();
      let bookingsToPurge = 0;
      let recordsToPurge = 0;

      if (period === 'all_user_records') {
        bookingsToPurge = (state.bookings || []).length;
        recordsToPurge = (state.records || []).length;
      } else {
        (state.bookings || []).forEach(b => {
          const d = (b.end || b.start || b.date) ? new Date(b.end || b.start || b.date) : null;
          if (d && !isNaN(d.getTime()) && d < cutoff) bookingsToPurge++;
        });
        (state.records || []).forEach(r => {
          const d = (r.service_date || r.next_service_date) ? new Date(r.service_date || r.next_service_date) : null;
          if (d && !isNaN(d.getTime()) && d < cutoff) recordsToPurge++;
        });
      }

      return {
        bookingsToPurge,
        recordsToPurge,
        totalBookings: (state.bookings || []).length,
        totalRecords: (state.records || []).length,
        cutoffDate: cutoff
      };
    },

    async purgeUserTransactions(period, adminUser) {
      if (!adminUser || adminUser.role !== 'admin') {
        throw new Error("Unauthorized: Only Administrators can purge data.");
      }

      const cutoff = this.getCutoffDate(period);
      if (!cutoff) throw new Error("Please select a valid retention period.");

      const state = this.getState();
      let keptBookings = [];
      let purgedBookingIds = [];

      if (period === 'all_user_records') {
        purgedBookingIds = (state.bookings || []).map(b => String(b.id));
      } else {
        (state.bookings || []).forEach(b => {
          const d = (b.end || b.start || b.date) ? new Date(b.end || b.start || b.date) : null;
          if (d && !isNaN(d.getTime()) && d < cutoff) purgedBookingIds.push(String(b.id));
          else keptBookings.push(b);
        });
      }

      let keptRecords = [];
      let purgedRecordIds = [];

      if (period === 'all_user_records') {
        purgedRecordIds = (state.records || []).map(r => String(r.id));
      } else {
        (state.records || []).forEach(r => {
          const d = (r.service_date || r.next_service_date) ? new Date(r.service_date || r.next_service_date) : null;
          if (d && !isNaN(d.getTime()) && d < cutoff) purgedRecordIds.push(String(r.id));
          else keptRecords.push(r);
        });
      }

      let purgedAuditLogs = 0;
      try {
        const logs = Array.isArray(state.auditLogs) && state.auditLogs.length > 0
          ? state.auditLogs
          : JSON.parse(localStorage.getItem('carePlusAuditLog') || '[]');
        const keptLogs = period === 'all_user_records' ? [] : logs.filter(l => {
          const d = l.timestamp ? new Date(l.timestamp) : null;
          return d && !isNaN(d.getTime()) && d >= cutoff;
        });
        purgedAuditLogs = logs.length - keptLogs.length;
        state.auditLogs = keptLogs;
        localStorage.setItem('carePlusAuditLog', JSON.stringify(keptLogs));
      } catch (e) { }

      state.bookings = keptBookings;
      state.records = keptRecords;
      state.deletedBookingIds = Array.from(new Set([...(state.deletedBookingIds || []), ...purgedBookingIds]));
      state.deletedRecordIds = Array.from(new Set([...(state.deletedRecordIds || []), ...purgedRecordIds]));

      this.saveState(state, true);
      if (this._lastPersistPromise) await this._lastPersistPromise;

      if (purgedRecordIds.length > 0) {
        await LabPoStorage.deleteKeys(purgedRecordIds);
      }

      if (window.LabFirebase && LabFirebase.isConfigured() && navigator.onLine !== false) {
        await LabFirebase.deleteDocsBatch('lab_bookings', purgedBookingIds);
        await LabFirebase.deleteDocsBatch('lab_records', purgedRecordIds);
        for (const rid of purgedRecordIds) {
          try { await LabFirebase.deleteAttachmentFromCloud(rid); } catch (e) { }
        }
        await LabFirebase.syncToCloud(state);
      }

      return {
        purgedBookings: purgedBookingIds.length,
        purgedRecords: purgedRecordIds.length,
        remainingBookings: keptBookings.length,
        remainingRecords: keptRecords.length,
        purgedPoCount: purgedRecordIds.length,
        purgedAuditLogs
      };
    }
  };

  const SESSION_KEY = 'labUserSession';

  const LabAuth = {
    getCurrentUser() {
      let emailOrUsername = null;
      try {
        emailOrUsername = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      } catch (e) { }
      if (!emailOrUsername) return null;

      const state = LabStateBridge.getState();
      const lower = emailOrUsername.toLowerCase().trim();

      const found = state.users.find(u =>
        u.username.toLowerCase() === lower ||
        u.username.toLowerCase().split('@')[0] === lower
      );

      if (found && typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.classList.add('has-active-session');
      }

      return found || null;
    },

    login(identifier, password) {
      if (!identifier || !password) return { success: false, message: 'Please enter Username and Password' };

      const trimmedId = identifier.trim().toLowerCase();
      const trimmedPass = password.trim();
      const state = LabStateBridge.getState();

      const user = state.users.find(u => {
        const uName = u.username.toLowerCase();
        const prefix = uName.split('@')[0];
        return (uName === trimmedId || prefix === trimmedId) && u.password === trimmedPass;
      });

      if (user) {
        try {
          localStorage.setItem(SESSION_KEY, user.username);
          sessionStorage.setItem(SESSION_KEY, user.username);
          localStorage.setItem('NoteLab_SessionToken', Math.random().toString(36).substring(2));
          if (typeof document !== 'undefined' && document.documentElement) {
            document.documentElement.classList.add('has-active-session');
          }
          if (window.LabFirebase) {
            LabFirebase.updatePresence(user);
          }
        } catch (e) { }
        return { success: true, user };
      }

      return { success: false, message: 'Invalid username or password' };
    },

    logout() {
      try {
        const cur = this.getCurrentUser();
        if (window.LabFirebase && cur) {
          LabFirebase.clearPresence(cur);
        }
        localStorage.removeItem(SESSION_KEY);
        sessionStorage.removeItem(SESSION_KEY);
        localStorage.removeItem('NoteLab_SessionToken');
        if (typeof document !== 'undefined' && document.documentElement) {
          document.documentElement.classList.remove('has-active-session');
        }
      } catch (e) { }
    },

    isAdmin() {
      const u = this.getCurrentUser();
      return !!(u && u.role === 'admin');
    },

    changePassword(oldPassword, newPassword) {
      const currentUser = this.getCurrentUser();
      if (!currentUser) {
        return { success: false, message: 'Please sign in before changing your password.' };
      }
      if (!oldPassword || !newPassword) {
        return { success: false, message: 'Please enter both current password and new password.' };
      }
      if (String(currentUser.password) !== String(oldPassword).trim()) {
        return { success: false, message: 'Current password is incorrect.' };
      }
      const cleanNew = String(newPassword).trim();
      if (cleanNew.length < 4) {
        return { success: false, message: 'New password must be at least 4 characters long.' };
      }
      if (String(oldPassword).trim() === cleanNew) {
        return { success: false, message: 'New password must be different from current password.' };
      }

      const state = LabStateBridge.getState();
      const uIdx = (state.users || []).findIndex(u =>
        String(u.id) === String(currentUser.id) ||
        u.username.toLowerCase() === currentUser.username.toLowerCase()
      );

      if (uIdx === -1) {
        return { success: false, message: 'User account not found in the system.' };
      }

      state.users[uIdx].password = cleanNew;
      state.users[uIdx].updatedAt = new Date().toISOString();
      LabStateBridge.saveState(state);

      currentUser.password = cleanNew;

      return { success: true, message: 'Password changed successfully.' };
    },

    syncSession() {
      try {
        const u = this.getCurrentUser();
        if (u) {
          localStorage.setItem(SESSION_KEY, u.username);
          sessionStorage.setItem(SESSION_KEY, u.username);
          if (typeof document !== 'undefined' && document.documentElement) {
            document.documentElement.classList.add('has-active-session');
          }
        }
      } catch (e) { }
    }
  };

  try {
    const _s = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    if (_s && typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.classList.add('has-active-session');
    }
  } catch (e) { }

  const LabAudio = {
    isMuted: () => true, initCtx: () => null, toggleMute: () => true,
    updateUI() {}, playTone() {}, playSuccess() {}, playClick() {}, playError() {}, playWarning() {}
  };

  const LabHaptic = {
    vibrate(pattern) {
      try {
        if ('vibrate' in navigator) {
          navigator.vibrate(pattern || 15);
        }
      } catch (e) { }
    },
    tap() { this.vibrate(12); },
    success() { this.vibrate([15, 40, 20]); },
    error() { this.vibrate([30, 40, 30]); }
  };

  const LabTheme = {
    getTheme() {
      return 'light';
    },

    setTheme() {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('dark');
        document.body?.classList.remove('dark');
      }
    },

    toggle() {
      this.setTheme();
      return 'light';
    },

    init() {
      try {
        localStorage.removeItem('lab_theme');
      } catch (e) { }
      this.setTheme();
    }
  };

  const LabAlert = {
    getSwalDefaults() {
      return {
        background: '#FFFFFF',
        color: '#0F172A',
        confirmButtonColor: '#0F766E',
        cancelButtonColor: '#94A3B8',
        customClass: {
          popup: 'lab-swal-popup',
          title: 'lab-swal-title',
          confirmButton: 'lab-swal-confirm-btn',
          cancelButton: 'lab-swal-cancel-btn'
        }
      };
    },

    toast(type, title, timer = 2200) {
      if (type === 'success') {
        LabHaptic.success();
      } else if (type === 'error') {
        LabHaptic.error();
      } else {
        LabHaptic.tap();
      }

      if (typeof Swal !== 'undefined') {
        const defaults = this.getSwalDefaults();
        return Swal.fire({
          toast: true,
          position: 'top-end',
          icon: type || 'info',
          title: title || '',
          showConfirmButton: false,
          timer: timer,
          timerProgressBar: true,
          background: defaults.background,
          color: defaults.color
        });
      }
    },

    confirm(options) {
      LabHaptic.tap();

      if (typeof Swal !== 'undefined') {
        const defaults = this.getSwalDefaults();
        let title = 'Confirm Action?';
        let text = '';
        let html = undefined;
        let icon = 'warning';
        let confirmText = 'Confirm';
        let cancelText = 'Cancel';
        let confirmColor = defaults.confirmButtonColor;

        if (typeof options === 'string') {
          title = options;
          if (arguments.length > 1) {
            const arg1 = arguments[1];
            if (typeof arg1 === 'string' && (arg1.includes('<') || arg1.includes('\n'))) {
              html = arg1;
            } else {
              text = arg1 || '';
            }
          }
          if (arguments.length > 2) confirmText = arguments[2];
          if (arguments.length > 3) cancelText = arguments[3];
        } else if (options && typeof options === 'object') {
          title = options.title || title;
          text = options.text || '';
          html = options.html;
          icon = options.icon || icon;
          confirmText = options.confirmText || confirmText;
          cancelText = options.cancelText || cancelText;
          confirmColor = options.confirmColor || confirmColor;
        }

        const swalOpts = {
          title,
          icon,
          showCancelButton: true,
          confirmButtonText: confirmText,
          cancelButtonText: cancelText,
          confirmButtonColor: confirmColor,
          cancelButtonColor: defaults.cancelButtonColor,
          background: defaults.background,
          color: defaults.color
        };
        if (html) swalOpts.html = html;
        else swalOpts.text = text;

        return Swal.fire(swalOpts).then(res => res.isConfirmed);
      }
      return Promise.resolve(confirm((typeof options === 'string' ? options : options.title) + '\n' + (typeof options === 'string' ? (arguments[1] || '') : (options.text || ''))));
    },

    success(title, text) {
      LabHaptic.success();
      if (typeof Swal !== 'undefined') {
        const defaults = this.getSwalDefaults();
        return Swal.fire({
          icon: 'success',
          title: title || 'Success',
          text: text || '',
          confirmButtonColor: defaults.confirmButtonColor,
          background: defaults.background,
          color: defaults.color
        });
      }
    },

    warning(title, text) {
      LabHaptic.tap();
      if (typeof Swal !== 'undefined') {
        const defaults = this.getSwalDefaults();
        return Swal.fire({
          icon: 'warning',
          title: title || 'Warning',
          text: text || '',
          confirmButtonColor: '#F59E0B',
          background: defaults.background,
          color: defaults.color
        });
      }
    },

    error(title, text) {
      LabHaptic.error();
      if (typeof Swal !== 'undefined') {
        const defaults = this.getSwalDefaults();
        return Swal.fire({
          icon: 'error',
          title: title || 'Error',
          text: text || '',
          confirmButtonColor: '#F43F5E',
          background: defaults.background,
          color: defaults.color
        });
      }
    }
  };

  const LabSmart = {

    getNextHourlySlot(hoursSpan = 1) {
      const now = new Date();
      now.setMinutes(0, 0, 0);
      now.setHours(now.getHours() + 1);

      const end = new Date(now.getTime() + hoursSpan * 3600000);

      const toLocalISO = (d) => {
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
      };

      return {
        start: toLocalISO(now),
        end: toLocalISO(end)
      };
    },

    getTodayDateString() {
      const d = new Date();
      const pad = n => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    },

    formatDateThai(dateStr) {
      if (!dateStr) return '-';
      try {
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return dateStr;
        return d.toLocaleDateString('en-US', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        });
      } catch (e) {
        return dateStr;
      }
    },

    escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    formatMoney(val) {
      const num = parseFloat(val) || 0;
      return '฿' + num.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    },

    setInlineError(inputEl, msg) {
      if (!inputEl) return;
      inputEl.classList.add('lab-input-error');

      let errEl = inputEl.parentNode.querySelector('.lab-inline-error-msg');
      if (!errEl) {
        errEl = document.createElement('div');
        errEl.className = 'lab-inline-error-msg';
        inputEl.parentNode.appendChild(errEl);
      }
      errEl.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> <span>${this.escapeHtml(msg)}</span>`;
      LabHaptic.error();

      const onInput = () => {
        this.clearInlineError(inputEl);
        inputEl.removeEventListener('input', onInput);
      };
      inputEl.addEventListener('input', onInput);
    },

    clearInlineError(inputEl) {
      if (!inputEl) return;
      inputEl.classList.remove('lab-input-error');
      const errEl = inputEl.parentNode.querySelector('.lab-inline-error-msg');
      if (errEl) errEl.remove();
    },

    togglePassword(inputId, btnEl) {
      const input = document.getElementById(inputId);
      if (!input) return;
      LabHaptic.tap();
      const isPass = input.type === 'password';
      input.type = isPass ? 'text' : 'password';
      const icon = btnEl ? btnEl.querySelector('i') : null;
      if (icon) {
        icon.className = isPass ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
      }
    },

    fillDemo(u, p, uId, pId) {
      LabHaptic.tap();
      const uInput = document.getElementById(uId);
      const pInput = document.getElementById(pId);
      if (uInput) {
        uInput.value = u;
        this.clearInlineError(uInput);
      }
      if (pInput) {
        pInput.value = p;
        this.clearInlineError(pInput);
      }
      LabAlert.toast('info', `Demo account selected: ${u}`, 1500);
    }
  };

  const MOBILE_BOUNCE_SELECTOR = [
    'button', 'a.mobile-quick-item', 'a.app-switch-btn', 'a.login-switch-pill',
    '.btn', '.ios-btn', '.lab-btn', '.nav-pill', '.nav-pill-mobile',
    '.mobile-nav-item', '.mobile-nav-fab', '.mobile-quick-item',
    '.mobile-hero-pill', '.mobile-filter-pill', '.mobile-icon-circle-btn',
    '.tab-btn', '.admin-tab', '.eq-card', '.cal-event-chip', '.demo-chip',
    '.modal-close-btn', '.nav-action-btn', '.col-filter-trigger'
  ].join(', ');

  function triggerMobileTapBounce(el) {
    if (!el || typeof window === 'undefined' || !window.matchMedia) return;
    const isMobileOrTouch = window.matchMedia('(max-width: 768px), (hover: none) and (pointer: coarse)').matches;
    if (!isMobileOrTouch) return;
    el.classList.remove('lab-tap-bounce');
    void el.offsetWidth;
    el.classList.add('lab-tap-bounce');
    clearTimeout(el._labBounceTimer);
    el._labBounceTimer = setTimeout(() => el.classList.remove('lab-tap-bounce'), 380);
  }

  document.addEventListener('click', (e) => {
    const target = e.target && e.target.closest ? e.target.closest(MOBILE_BOUNCE_SELECTOR) : null;
    if (target) {
      LabHaptic.tap();
      triggerMobileTapBounce(target);
    }
  }, { passive: true });

  const LabFirebase = {
    CONFIG_KEY: 'lab_firebase_config',
    app: null,
    db: null,
    isConnecting: false,
    _initPromise: null,

    DEFAULT_CONFIG: {
      apiKey: [65, 73, 122, 97, 83, 121, 67, 111, 48, 48, 110, 106, 122, 49, 56, 66, 83, 118, 82, 108, 54, 76, 71, 104, 78, 104, 82, 98, 85, 81, 55, 65, 90, 79, 109, 113, 98, 82, 111].map(c => String.fromCharCode(c)).join(''),
      authDomain: "mpir-lab-suite.firebaseapp.com",
      projectId: "mpir-lab-suite",
      storageBucket: "mpir-lab-suite.firebasestorage.app",
      messagingSenderId: "619561217857",
      appId: "1:619561217857:web:1543a9598a1046642efbc0"
    },

    sanitizePayload(val) {
      if (val === undefined) return null;
      if (val === null || typeof val !== 'object') return val;
      if (val instanceof Date) return val.toISOString();
      if (Array.isArray(val)) {
        return val.map(item => this.sanitizePayload(item));
      }
      const clean = {};
      for (const key of Object.keys(val)) {
        const item = val[key];
        if (item !== undefined) {
          clean[key] = this.sanitizePayload(item);
        }
      }
      return clean;
    },

    getConfig() {
      try {
        const raw = localStorage.getItem(this.CONFIG_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);

          if (parsed && parsed.disabled) {
            return { disabled: true };
          }
          if (parsed && parsed.apiKey && parsed.projectId && !parsed.projectId.includes('xxxx')) {
            return parsed;
          }
        }
      } catch (e) { }

      if (this.DEFAULT_CONFIG && this.DEFAULT_CONFIG.apiKey && this.DEFAULT_CONFIG.projectId) {
        return this.DEFAULT_CONFIG;
      }
      return null;
    },

    saveConfig(cfg) {
      if (!cfg || typeof cfg !== 'object' || cfg.disabled) {
        localStorage.setItem(this.CONFIG_KEY, JSON.stringify({ disabled: true }));
        this.db = null;
        this.app = null;
        this.isConnecting = false;
        this._initPromise = null;
        this._listenersAttached = false;
        this._syncedBookingHashes.clear();
        this._syncedRecordHashes.clear();
        this._lastMasterHash = '';
        window.dispatchEvent(new CustomEvent('labCloudStatusChange', { detail: this.getStatus() }));
        LabAlert.toast('info', 'Cloud disconnected (running in Local-first mode)');
        return;
      }
      localStorage.setItem(this.CONFIG_KEY, JSON.stringify(cfg));
      this.init().then(ok => {
        window.dispatchEvent(new CustomEvent('labCloudStatusChange', { detail: this.getStatus() }));
        if (ok) {
          LabAlert.toast('success', 'Connected to Firebase Cloud successfully');
          this.syncToCloud(LabStateBridge.getState(), { forceFull: true });
        } else {
          LabAlert.toast('warning', 'Config saved, but could not connect to Cloud (running Locally)');
        }
      });
    },

    clearConfig() {
      this.saveConfig({ disabled: true });
    },

    isConfigured() {
      const cfg = this.getConfig();
      return !!(cfg && !cfg.disabled && cfg.apiKey && cfg.projectId);
    },

    getStatus() {
      const configured = this.isConfigured();
      return {
        configured,
        plan: 'Split Collections v2 (2GB+ Ready · Per-Doc Bookings/Records/PDFs)',
        statusText: configured
          ? (navigator.onLine ? 'Cloud Connected (Real-time Sync Active)' : 'Cloud Configured (Offline Fallback)')
          : 'Local Storage Bridge (Ready for Firebase Config)',
        isOnline: configured && navigator.onLine,
        badgeClass: configured
          ? (navigator.onLine ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200')
          : 'bg-gray-100 text-gray-600 border-gray-200'
      };
    },

    SCHEMA_VERSION: 2,
    MAX_FILES_PER_RECORD: 5,
    MAX_PDF_RAW_BYTES: 2 * 1024 * 1024,
    MAX_DOC_BYTES: 950 * 1024,
    MAX_CHUNK_CHARS: 750 * 1024,
    MAX_ENCODED_FILE_BYTES: 3 * 1024 * 1024,
    _syncedBookingHashes: new Map(),
    _syncedRecordHashes: new Map(),
    _deletedRecordSynced: new Set(),
    _lastMasterHash: '',
    _listenersAttached: false,
    _migrating: false,

    _itemHash(item) {
      try { return JSON.stringify(item); } catch { return String(Date.now()); }
    },

    _byteSize(obj) {
      try { return new Blob([JSON.stringify(obj)]).size; } catch { return JSON.stringify(obj).length * 2; }
    },

    async _commitOps(ops) {
      if (!this.db || !ops.length) return;
      const CHUNK = 450;
      for (let i = 0; i < ops.length; i += CHUNK) {
        const batch = this.db.batch();
        for (const op of ops.slice(i, i + CHUNK)) {
          if (op.type === 'delete') batch.delete(op.ref);
          else batch.set(op.ref, op.data, op.opts || {});
        }
        await batch.commit();
      }
    },

    async deleteDocsBatch(collectionName, ids) {
      if (!Array.isArray(ids) || ids.length === 0) return true;
      if (!this.db) {
        const ok = await this.init();
        if (!ok || !this.db) return false;
      }
      try {
        const col = this.db.collection(collectionName);
        const ops = ids.map(id => ({ type: 'delete', ref: col.doc(String(id).trim()) })).filter(x => x.ref.id);
        await this._commitOps(ops);
        const cache = collectionName === 'lab_bookings' ? this._syncedBookingHashes : (collectionName === 'lab_records' ? this._syncedRecordHashes : null);
        if (cache) ids.forEach(id => cache.delete(String(id).trim()));
        return true;
      } catch (err) {
        console.warn(`[LabFirebase] deleteDocsBatch(${collectionName}) error:`, err);
        return false;
      }
    },

    loadScript(src) {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
        const s = document.createElement('script');
        s.src = src;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Failed to load ' + src));
        document.head.appendChild(s);
      });
    },

    async init() {
      const cfg = this.getConfig();
      if (!cfg || cfg.disabled || !cfg.apiKey || !cfg.projectId) return false;
      if (this.db) return true;
      if (this._initPromise) return this._initPromise;

      this.isConnecting = true;
      this._initPromise = (async () => {
        try {
          if (typeof firebase === 'undefined') {
            await this.loadScript('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js');
            await this.loadScript('https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore-compat.js');
          }
          this.app = firebase.apps.length ? firebase.app() : firebase.initializeApp(cfg);
          this.db = firebase.firestore();
          this.listenToRemote();
          this.isConnecting = false;
          window.dispatchEvent(new CustomEvent('labCloudStatusChange', { detail: this.getStatus() }));
          return true;
        } catch (err) {
          console.warn("[LabFirebase] Cloud fallback to LocalStorage:", err);
          this.isConnecting = false;
          window.dispatchEvent(new CustomEvent('labCloudStatusChange', { detail: this.getStatus() }));
          return false;
        } finally {
          this._initPromise = null;
        }
      })();

      return this._initPromise;
    },

    _lastLocalWriteTs: 0,
    _lastCleanedSig: '',

    async syncToCloud(state, opts = {}) {
      if (!this.db) {
        const ok = await this.init();
        if (!ok || !this.db) return false;
      }
      try {
        this._lastLocalWriteTs = Date.now();
        const forceFull = !!opts.forceFull;
        const sanitized = this.sanitizePayload(state || {});
        delete sanitized.poFilesDb;
        delete sanitized.user;
        delete sanitized.equipment;

        const bookings = Array.isArray(sanitized.bookings) ? sanitized.bookings : [];
        const records = Array.isArray(sanitized.records) ? sanitized.records : [];
        delete sanitized.bookings;
        delete sanitized.records;

        const masterPayload = {
          ...sanitized,
          auditLogs: Array.isArray(sanitized.auditLogs) ? sanitized.auditLogs.slice(0, 300) : [],
          schemaVersion: this.SCHEMA_VERSION
        };
        const masterHash = this._itemHash(masterPayload);
        if (forceFull || masterHash !== this._lastMasterHash) {
          const writeMaster = {
            ...masterPayload,
            bookings: firebase.firestore.FieldValue.delete(),
            records: firebase.firestore.FieldValue.delete(),
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
          };
          await this.db.collection('lab_suite').doc('current_state').set(writeMaster, { merge: true });
          this._lastMasterHash = masterHash;
        }

        const bkCol = this.db.collection('lab_bookings');
        const bkOps = [];
        const liveBkIds = new Set();
        for (const b of bookings) {
          if (!b || b.id == null) continue;
          const idStr = String(b.id).trim();
          if (!idStr) continue;
          liveBkIds.add(idStr);
          const h = this._itemHash(b);
          if (forceFull || this._syncedBookingHashes.get(idStr) !== h) {
            bkOps.push({ type: 'set', ref: bkCol.doc(idStr), data: { ...b, id: idStr } });
            this._syncedBookingHashes.set(idStr, h);
          }
        }
        for (const oldId of Array.from(this._syncedBookingHashes.keys())) {
          if (!liveBkIds.has(oldId)) {
            bkOps.push({ type: 'delete', ref: bkCol.doc(oldId) });
            this._syncedBookingHashes.delete(oldId);
          }
        }

        const recCol = this.db.collection('lab_records');
        const recOps = [];
        const liveRecIds = new Set();
        const deletedRecIds = new Set(
          (Array.isArray(sanitized.deletedRecordIds) ? sanitized.deletedRecordIds : [])
            .map(x => String(x || '').trim())
            .filter(Boolean)
        );
        for (const r of records) {
          if (!r || r.id == null || r.deleted) continue;
          const idStr = String(r.id).trim();
          if (!idStr || deletedRecIds.has(idStr)) continue;
          liveRecIds.add(idStr);
          this._deletedRecordSynced.delete(idStr);
          const h = this._itemHash(r);
          if (forceFull || this._syncedRecordHashes.get(idStr) !== h) {
            recOps.push({ type: 'set', ref: recCol.doc(idStr), data: { ...r, id: idStr } });
            this._syncedRecordHashes.set(idStr, h);
          }
        }
        for (const oldId of Array.from(this._syncedRecordHashes.keys())) {
          if (!liveRecIds.has(oldId)) {
            recOps.push({ type: 'delete', ref: recCol.doc(oldId) });
            this._syncedRecordHashes.delete(oldId);
            this._deletedRecordSynced.add(oldId);
          }
        }
        for (const delId of deletedRecIds) {
          if (!liveRecIds.has(delId) && !this._deletedRecordSynced.has(delId)) {
            recOps.push({ type: 'delete', ref: recCol.doc(delId) });
            this._deletedRecordSynced.add(delId);
          }
        }

        if (bkOps.length) await this._commitOps(bkOps);
        if (recOps.length) await this._commitOps(recOps);
        return true;
      } catch (err) {
        console.warn("[LabFirebase] syncToCloud notice:", err);
        return false;
      }
    },

    _reassembleAttachmentDocs(docItems) {
      const grouped = {};
      const chunkMap = {};
      const legacy = {};

      (docItems || []).forEach(item => {
        const d = item && item.data;
        if (!d) return;
        const docId = String(item.id || '');
        const rid = String(d.recordId || docId.split('__f')[0]);
        if (!rid) return;

        if (d.isChunk) {
          const fIdx = Number(d.fileIndex || 0);
          const cIdx = Number(d.chunkIndex || 0);
          const key = `${rid}__f${fIdx}`;
          if (!chunkMap[key]) chunkMap[key] = {};
          chunkMap[key][cIdx] = typeof d.chunkData === 'string' ? d.chunkData : '';
          return;
        }

        if (d.file) {
          if (!grouped[rid]) grouped[rid] = [];
          grouped[rid].push({
            idx: Number(d.fileIndex || 0),
            chunked: !!d.chunked,
            chunkCount: Number(d.chunkCount || 0),
            file: d.file
          });
        } else if (Array.isArray(d.files)) {
          legacy[rid] = d.files;
        }
      });

      const res = { ...legacy };
      for (const [rid, items] of Object.entries(grouped)) {
        const assembled = [];
        items.sort((a, b) => a.idx - b.idx).forEach(entry => {
          if (entry.chunked && entry.chunkCount > 0) {
            const key = `${rid}__f${entry.idx}`;
            const parts = chunkMap[key] || {};
            const joined = [];
            let complete = true;
            for (let c = 0; c < entry.chunkCount; c++) {
              if (typeof parts[c] !== 'string') { complete = false; break; }
              joined.push(parts[c]);
            }
            if (complete) {
              assembled.push({ ...entry.file, data: joined.join('') });
            } else {
              console.warn(`[LabFirebase] Incomplete chunked attachment ${key}`);
            }
          } else {
            assembled.push(entry.file);
          }
        });
        if (assembled.length > 0) res[rid] = assembled;
      }
      return res;
    },

    async syncAttachmentToCloud(recordId, files, silent = false) {
      if (!recordId || !Array.isArray(files) || files.length === 0) return false;
      if (!this.db) {
        const ok = await this.init();
        if (!ok || !this.db) return false;
      }
      try {
        const rid = String(recordId).trim();
        const col = this.db.collection('lab_attachments');
        const docsToWrite = [];
        const maxEncodedBytes = this.MAX_ENCODED_FILE_BYTES || (3 * 1024 * 1024);
        const chunkChars = this.MAX_CHUNK_CHARS || (750 * 1024);
        const tsVal = (typeof firebase !== 'undefined' && firebase.firestore && firebase.firestore.FieldValue)
          ? firebase.firestore.FieldValue.serverTimestamp()
          : Date.now();
        let fileIdx = 0;

        for (const f of files.slice(0, this.MAX_FILES_PER_RECORD)) {
          let entry = f;
          if (f && f.data && !f.compressed) {
            const comp = await LabCompressor.compressDataUrl(f.data, f.name);
            entry = {
              name: f.name, compressed: comp.compressed, format: comp.format,
              mimeType: comp.mimeType, origSize: comp.origSize, compSize: comp.compSize,
              ratio: comp.ratio, data: comp.data
            };
          }
          const clean = this.sanitizePayload(entry);
          const dataStr = typeof clean.data === 'string' ? clean.data : '';
          if (dataStr.length > maxEncodedBytes) {
            if (!silent) {
              LabAlert.error(
                `"${f.name || 'PDF'}" exceeds the 2 MB per-file cloud limit (encoded > 3 MB). Compress the PDF before uploading.`,
                'File Too Large for Cloud'
              );
            }
            return false;
          }

          if (this._byteSize({ recordId: rid, fileIndex: fileIdx, file: clean }) <= this.MAX_DOC_BYTES) {
            docsToWrite.push({
              id: `${rid}__f${fileIdx}`,
              data: {
                recordId: rid,
                fileIndex: fileIdx,
                file: clean,
                updatedAt: tsVal
              }
            });
          } else {
            const chunks = [];
            for (let offset = 0; offset < dataStr.length; offset += chunkChars) {
              chunks.push(dataStr.slice(offset, offset + chunkChars));
            }
            docsToWrite.push({
              id: `${rid}__f${fileIdx}`,
              data: {
                recordId: rid,
                fileIndex: fileIdx,
                chunked: true,
                chunkCount: chunks.length,
                file: { ...clean, data: '' },
                updatedAt: tsVal
              }
            });
            chunks.forEach((chunkStr, cIdx) => {
              docsToWrite.push({
                id: `${rid}__f${fileIdx}__c${cIdx}`,
                data: {
                  recordId: rid,
                  fileIndex: fileIdx,
                  chunkIndex: cIdx,
                  isChunk: true,
                  chunkData: chunkStr,
                  updatedAt: tsVal
                }
              });
            });
          }
          fileIdx++;
        }

        const existingSnap = await col.where('recordId', '==', rid).get();
        const ops = [];
        const targetIds = new Set(docsToWrite.map(d => d.id));
        existingSnap.forEach(d => {
          if (!targetIds.has(d.id)) ops.push({ type: 'delete', ref: d.ref });
        });
        ops.push({ type: 'delete', ref: col.doc(rid) });
        docsToWrite.forEach(docItem => {
          ops.push({ type: 'set', ref: col.doc(docItem.id), data: docItem.data });
        });
        await this._commitOps(ops);
        return true;
      } catch (err) {
        console.warn(`[LabFirebase] syncAttachmentToCloud error for record ${recordId}:`, err);
        if (!silent) LabAlert.toast('warning', 'PDF saved locally; cloud sync failed (check file size / network).', 3500);
        return false;
      }
    },

    async fetchAttachmentFromCloud(recordId) {
      if (!recordId) return null;
      if (!this.db) {
        const ok = await this.init();
        if (!ok || !this.db) return null;
      }
      try {
        const rid = String(recordId).trim();
        const col = this.db.collection('lab_attachments');
        const snap = await col.where('recordId', '==', rid).get();
        const docItems = [];
        snap.forEach(doc => docItems.push({ id: doc.id, data: doc.data() }));
        const map = this._reassembleAttachmentDocs(docItems);
        if (Array.isArray(map[rid]) && map[rid].length > 0) return map[rid];

        const legacyDoc = await col.doc(rid).get();
        if (legacyDoc.exists) {
          const d = legacyDoc.data();
          return d && Array.isArray(d.files) ? d.files : null;
        }
        return null;
      } catch (err) {
        console.warn(`[LabFirebase] fetchAttachmentFromCloud error for record ${recordId}:`, err);
        return null;
      }
    },

    async fetchAllAttachmentsFromCloud() {
      if (!this.db) {
        const ok = await this.init();
        if (!ok || !this.db) return {};
      }
      try {
        const snapshot = await this.db.collection('lab_attachments').get();
        const docItems = [];
        snapshot.forEach(doc => docItems.push({ id: doc.id, data: doc.data() }));
        return this._reassembleAttachmentDocs(docItems);
      } catch (err) {
        console.warn("[LabFirebase] fetchAllAttachmentsFromCloud notice:", err);
        return {};
      }
    },

    async deleteAttachmentFromCloud(recordId) {
      if (!recordId) return false;
      if (!this.db) {
        const ok = await this.init();
        if (!ok || !this.db) return false;
      }
      try {
        const rid = String(recordId).trim();
        const col = this.db.collection('lab_attachments');
        const snap = await col.where('recordId', '==', rid).get();
        const ops = [{ type: 'delete', ref: col.doc(rid) }];
        snap.forEach(d => ops.push({ type: 'delete', ref: d.ref }));
        await this._commitOps(ops);
        return true;
      } catch (err) {
        console.warn(`[LabFirebase] deleteAttachmentFromCloud error for record ${recordId}:`, err);
        return false;
      }
    },

    async fetchStateFromCloud() {
      if (!this.db) {
        const ok = await this.init();
        if (!ok || !this.db) return null;
      }
      try {
        const [masterSnap, bkSnap, recSnap] = await Promise.all([
          this.db.collection('lab_suite').doc('current_state').get(),
          this.db.collection('lab_bookings').get(),
          this.db.collection('lab_records').get()
        ]);
        const master = masterSnap.exists ? masterSnap.data() : {};
        const colBookings = [];
        bkSnap.forEach(d => { const v = d.data(); if (v) colBookings.push({ ...v, id: String(v.id || d.id) }); });
        const colRecords = [];
        recSnap.forEach(d => { const v = d.data(); if (v) colRecords.push({ ...v, id: String(v.id || d.id) }); });

        const legacyBk = Array.isArray(master.bookings) ? master.bookings : [];
        const legacyRec = Array.isArray(master.records) ? master.records : [];

        const bkMap = new Map();
        [...legacyBk, ...colBookings].forEach(b => { if (b && b.id != null) bkMap.set(String(b.id), b); });
        const recMap = new Map();
        [...legacyRec, ...colRecords].forEach(r => { if (r && r.id != null) recMap.set(String(r.id), r); });

        return { ...master, bookings: Array.from(bkMap.values()), records: Array.from(recMap.values()) };
      } catch (err) {
        return null;
      }
    },

    _presenceInterval: null,
    async updatePresence(user) {
      if (!user || !user.username) return;
      if (!this.db) {
        const ok = await this.init();
        if (!ok || !this.db) return;
      }
      try {
        const safeId = encodeURIComponent(user.username.toLowerCase()).replace(/[\.\$\[\]\#\/]/g, '_');
        await this.db.collection('lab_presence').doc(safeId).set({
          username: user.username,
          name: user.name || user.username.split('@')[0],
          role: user.role || 'user',
          lastSeen: firebase.firestore.FieldValue.serverTimestamp(),
          online: true
        }, { merge: true });

        if (!this._presenceInterval) {
          this._presenceInterval = setInterval(() => {
            if (typeof document !== 'undefined' && document.hidden) return;
            const cur = LabAuth.getCurrentUser();
            if (cur) this.updatePresence(cur);
            else this.clearPresence();
          }, 60000);
        }
      } catch (e) {
        console.warn("[LabFirebase] updatePresence notice:", e);
      }
    },

    async clearPresence(user) {
      if (this._presenceInterval) {
        clearInterval(this._presenceInterval);
        this._presenceInterval = null;
      }
      const cur = user || LabAuth.getCurrentUser();
      if (!cur || !cur.username || !this.db) return;
      try {
        const safeId = encodeURIComponent(cur.username.toLowerCase()).replace(/[\.\$\[\]\#\/]/g, '_');
        await this.db.collection('lab_presence').doc(safeId).delete();
        window.dispatchEvent(new CustomEvent('labPresenceSync', { detail: [] }));
      } catch (e) {
        try {
          const safeId = encodeURIComponent(cur.username.toLowerCase()).replace(/[\.\$\[\]\#\/]/g, '_');
          await this.db.collection('lab_presence').doc(safeId).set({
            online: false,
            lastSeen: firebase.firestore.FieldValue.serverTimestamp()
          }, { merge: true });
        } catch (err) { }
      }
    },

    listenToPresence(callback) {
      if (!this.db) return;
      try {
        this.db.collection('lab_presence').onSnapshot((snap) => {
          const activeUsers = [];
          const now = Date.now();
          snap.forEach(doc => {
            const d = doc.data();
            if (d && d.online !== false) {
              let lastTime = now;
              if (d.lastSeen && typeof d.lastSeen.toMillis === 'function') lastTime = d.lastSeen.toMillis();
              else if (d.lastSeen && d.lastSeen.seconds) lastTime = d.lastSeen.seconds * 1000;
              if (now - lastTime < 180000) activeUsers.push(d);
            }
          });
          if (typeof callback === 'function') callback(activeUsers);
          window.dispatchEvent(new CustomEvent('labPresenceSync', { detail: activeUsers }));
        }, (err) => {
          console.warn("[LabFirebase] Presence listener notice:", err);
        });
      } catch (e) { }
    },

    getSignature(data) {
      if (!data) return '';
      const b = (data.bookings || []).map(x => {
        const fin = x.finishDetails ? (x.finishDetails.finishedAt || 'fin') : '';
        return `${x.id}:${x.status || ''}:${x.start || ''}:${x.end || ''}:${x.originalEnd || ''}:${x.eqId || x.equipmentId || ''}:${x.project || ''}:${x.desc || ''}:${x.user || ''}:${x.type || ''}:${x.deleted ? 1 : 0}:${fin}:${x.updatedAt || ''}`;
      }).join('|');
      const r = (data.records || []).map(x => `${x.id}:${x.equipment_name || ''}:${x.equipment_id || ''}:${x.type || ''}:${x.service_date || ''}:${x.end_date || ''}:${x.next_service_date || ''}:${x.calendar_status || ''}:${x.maintenance_cost || ''}:${(x.technicians || []).join(',')}:${x.reporter || ''}:${x.building || ''}:${x.model || ''}:${x.details || ''}:${x.po_number || ''}:${(x.po_files || []).join(',')}:${x.po_file || ''}:${x.deleted ? 1 : 0}:${x.updatedAt || ''}`).join('|');
      const u = (data.users || []).map(x => `${x.id}:${x.username}:${x.name}:${x.role}:${(x.warnings || []).length}:${x.updatedAt || ''}`).join('|');
      const e = (data.equipments || data.equipment || []).map(x => `${x.id}:${x.name || ''}:${x.building_id || ''}:${x.model || ''}:${x.serial || ''}:${x.custodian || ''}:${x.location || ''}:${x.updatedAt || ''}`).join('|');
      const loc = (data.buildings || []).map(x => `${x.id}:${x.name || ''}:${x.updatedAt || ''}`).join('|');
      const tech = (data.technicians || []).join('|');
      const rep = (data.reporters || []).join('|');
      const a = (data.auditLogs || []).slice(0, 20).map(x => `${x.id}:${x.action || ''}:${x.timestamp || ''}`).join('|');
      const delBk = (data.deletedBookingIds || []).join('|');
      const delRec = (data.deletedRecordIds || []).join('|');
      const delBld = (data.deletedBuildingIds || []).join('|');
      const delEq = (data.deletedEquipmentIds || []).join('|');
      const delUsr = (data.deletedUserIds || []).join('|');
      return `${b}##${r}##${u}##${e}##${loc}##${tech}:${data.techniciansUpdatedAt || ''}##${rep}:${data.reportersUpdatedAt || ''}##${a}##${delBk}##${delRec}##${delBld}##${delEq}##${delUsr}`;
    },

    _parseTime(val) {
      if (!val) return 0;
      if (typeof val === 'number') return val;
      const t = new Date(val).getTime();
      return isNaN(t) ? 0 : t;
    },

    _mergeBookingsList(curBookings, remBookings, delBkSet, inLocalWriteCooldown) {
      let cloudNeedsUpdate = false;
      const mergedMap = new Map();
      (curBookings || []).forEach(b => {
        if (!b || b.id == null) return;
        const idStr = String(b.id).trim();
        const copy = { ...b, id: idStr };
        if (delBkSet.has(idStr)) { copy.deleted = true; copy.status = 'Deleted'; }
        mergedMap.set(idStr, copy);
      });
      (remBookings || []).forEach(rb => {
        if (!rb || rb.id == null) return;
        const idStr = String(rb.id).trim();
        const remCopy = { ...rb, id: idStr };
        if (delBkSet.has(idStr)) { remCopy.deleted = true; remCopy.status = 'Deleted'; }
        if (!mergedMap.has(idStr)) {
          mergedMap.set(idStr, remCopy);
        } else {
          const localB = mergedMap.get(idStr);
          const localTime = this._parseTime(localB.updatedAt);
          const remoteTime = this._parseTime(remCopy.updatedAt);
          const localIsNewer = (localTime > 0 && localTime >= remoteTime) ||
            (inLocalWriteCooldown && this._itemHash(localB) !== this._itemHash(remCopy));
          const mergedB = localIsNewer ? { ...remCopy, ...localB, id: idStr } : { ...localB, ...remCopy, id: idStr };
          if (localTime > remoteTime) cloudNeedsUpdate = true;
          if (localB.deleted || remCopy.deleted || delBkSet.has(idStr) || localB.status === 'Deleted' || remCopy.status === 'Deleted') {
            mergedB.deleted = true;
            mergedB.status = 'Deleted';
            if (!remCopy.deleted) cloudNeedsUpdate = true;
          }
          if (localB.finishDetails && !remCopy.finishDetails) {
            mergedB.finishDetails = localB.finishDetails;
            if (!mergedB.deleted) mergedB.status = 'Finished';
            if (localB.end) mergedB.end = localB.end;
            if (localB.originalEnd) mergedB.originalEnd = localB.originalEnd;
            if (localB.durationMins) mergedB.durationMins = localB.durationMins;
            cloudNeedsUpdate = true;
          } else if (remCopy.finishDetails && !localB.finishDetails) {
            const localRescheduledFuture = localIsNewer && remCopy.finishDetails.autoFinished && localB.end && (new Date(localB.end).getTime() > Date.now());
            if (!localRescheduledFuture) {
              mergedB.finishDetails = remCopy.finishDetails;
              if (!mergedB.deleted) mergedB.status = 'Finished';
            }
          } else if (remCopy.finishDetails && localB.finishDetails) {
            mergedB.finishDetails = localIsNewer
              ? { ...remCopy.finishDetails, ...localB.finishDetails }
              : { ...localB.finishDetails, ...remCopy.finishDetails };
            if (!mergedB.deleted) mergedB.status = 'Finished';
          }
          if (Array.isArray(localB.history) || Array.isArray(remCopy.history)) {
            const histMap = new Map();
            (localB.history || []).forEach(h => { if (h) histMap.set(`${h.action}_${h.timestamp}`, h); });
            (remCopy.history || []).forEach(h => { if (h) histMap.set(`${h.action}_${h.timestamp}`, h); });
            mergedB.history = Array.from(histMap.values()).sort((x, y) => new Date(x.timestamp) - new Date(y.timestamp));
          }
          mergedMap.set(idStr, mergedB);
        }
      });
      return { list: Array.from(mergedMap.values()), cloudNeedsUpdate };
    },

    _mergeRecordsList(curRecords, remRecords, delRecSet, inLocalWriteCooldown) {
      let cloudNeedsUpdate = false;
      const mergedMap = new Map();
      (curRecords || []).forEach(r => {
        if (!r || !r.id || r.deleted) return;
        const idStr = String(r.id).trim();
        if (!delRecSet.has(idStr)) mergedMap.set(idStr, { ...r, id: idStr });
      });
      (remRecords || []).forEach(r => {
        if (!r || !r.id || r.deleted) return;
        const idStr = String(r.id).trim();
        if (delRecSet.has(idStr)) return;
        const remRec = { ...r, id: idStr };
        if (!mergedMap.has(idStr)) {
          mergedMap.set(idStr, remRec);
        } else {
          const localR = mergedMap.get(idStr);
          const localTime = this._parseTime(localR.updatedAt);
          const remoteTime = this._parseTime(remRec.updatedAt);
          const localIsNewer = (localTime > 0 && localTime >= remoteTime) ||
            (inLocalWriteCooldown && this._itemHash(localR) !== this._itemHash(remRec));
          if (localTime > remoteTime) cloudNeedsUpdate = true;
          mergedMap.set(idStr, localIsNewer ? { ...remRec, ...localR, id: idStr } : { ...localR, ...remRec, id: idStr });
        }
      });
      return { list: Array.from(mergedMap.values()), cloudNeedsUpdate };
    },

    listenToRemote() {
      if (!this.db || this._listenersAttached) return;
      this._listenersAttached = true;

      const applyRemoteMerge = (remoteMaster, remoteBookings, remoteRecords, hasLegacyArrays = false) => {
        const current = LabStateBridge.getState();
        const curSig = this.getSignature(current);
        const inCooldown = (Date.now() - (this._lastLocalWriteTs || 0)) < 3500;
        let cloudNeedsUpdate = false;

        const rm = remoteMaster || {};
        const combinedDeletedBookingIds = Array.from(new Set(
          (current.deletedBookingIds || [])
            .concat(Array.isArray(rm.deletedBookingIds) ? rm.deletedBookingIds : [])
            .concat((current.bookings || []).filter(b => b && (b.deleted || b.status === 'Deleted')).map(b => String(b.id)))
            .concat((remoteBookings || []).filter(b => b && (b.deleted || b.status === 'Deleted')).map(b => String(b.id)))
            .map(x => String(x || '').trim()).filter(Boolean)
        ));
        const delBkSet = new Set(combinedDeletedBookingIds);
        const bkRes = this._mergeBookingsList(current.bookings, remoteBookings, delBkSet, inCooldown);
        if (bkRes.cloudNeedsUpdate) cloudNeedsUpdate = true;

        const combinedDeletedRecordIds = Array.from(new Set(
          (current.deletedRecordIds || [])
            .concat(Array.isArray(rm.deletedRecordIds) ? rm.deletedRecordIds : [])
            .concat((current.records || []).filter(r => r && r.deleted).map(r => String(r.id)))
            .concat((remoteRecords || []).filter(r => r && r.deleted).map(r => String(r.id)))
            .map(x => String(x || '').trim()).filter(Boolean)
        ));
        const delRecSet = new Set(combinedDeletedRecordIds);
        const recRes = this._mergeRecordsList(current.records, remoteRecords, delRecSet, inCooldown);
        if (recRes.cloudNeedsUpdate) cloudNeedsUpdate = true;

        let merged = {
          ...current,
          bookings: bkRes.list,
          deletedBookingIds: combinedDeletedBookingIds,
          records: recRes.list,
          deletedRecordIds: combinedDeletedRecordIds
        };

        let remoteHasOlderBuildings = false;
        let rawRemEquip = [];
        let mergedEquip = current.equipments || [];
        let combinedDeletedIds = current.deletedEquipmentIds || [];
        let combinedDeletedBuildingIds = current.deletedBuildingIds || [];
        let combinedDeletedUserIds = current.deletedUserIds || [];

        if (remoteMaster) {
          const mergeTsMap = (a, b) => {
            const out = { ...(a || {}) };
            Object.entries(b || {}).forEach(([k, v]) => {
              const tA = this._parseTime(out[k]);
              const tB = this._parseTime(v);
              if (tB > tA) out[k] = tB;
            });
            return out;
          };

          const combinedDeletedEqAt = mergeTsMap(current.deletedEquipmentAt, rm.deletedEquipmentAt);
          combinedDeletedIds = Array.from(new Set(
            (current.deletedEquipmentIds || []).concat(Array.isArray(rm.deletedEquipmentIds) ? rm.deletedEquipmentIds : [])
              .map(x => String(x || '').trim()).filter(Boolean)
          ));
          rawRemEquip = Array.isArray(rm.equipments) ? rm.equipments : (Array.isArray(rm.equipment) ? rm.equipment : []);

          const eqMap = new Map();
          const considerEq = (item, fromLocal) => {
            if (!item || !item.id) return;
            const idStr = String(item.id).trim();
            const isDel = LabStateBridge.isEquipmentDeleted(item, combinedDeletedIds);
            const itemTs = this._parseTime(item.updatedAt);
            const delTs = LabStateBridge.getEquipmentDeletedAt(item, combinedDeletedEqAt);
            const otherSideDeleted = fromLocal
              ? LabStateBridge.isEquipmentDeleted(item, rm.deletedEquipmentIds || [])
              : LabStateBridge.isEquipmentDeleted(item, current.deletedEquipmentIds || []);

            if (isDel) {
              const liveBeatsDelete = (itemTs > delTs && itemTs > 0 && (delTs > 0 || !otherSideDeleted)) || (fromLocal && inCooldown && itemTs > 0 && delTs < itemTs);
              if (!liveBeatsDelete) return;
              const dropKeys = new Set(LabStateBridge._eqIdVariants(idStr).map(v => v.toLowerCase()));
              combinedDeletedIds = combinedDeletedIds.filter(d => !dropKeys.has(String(d || '').trim().toLowerCase()));
              Object.keys(combinedDeletedEqAt).forEach(k => { if (dropKeys.has(String(k || '').trim().toLowerCase())) combinedDeletedEqAt[k] = 0; });
              cloudNeedsUpdate = true;
            }

            if (!eqMap.has(idStr)) {
              eqMap.set(idStr, { ...item, id: idStr });
            } else {
              const ex = eqMap.get(idStr);
              const exT = this._parseTime(ex.updatedAt);
              const inT = itemTs;
              const keepExisting = (exT > 0 && exT >= inT) || (!fromLocal && inCooldown && this._itemHash(ex) !== this._itemHash(item));
              if (!fromLocal && exT > inT) cloudNeedsUpdate = true;
              eqMap.set(idStr, keepExisting ? { ...item, ...ex, id: idStr } : { ...ex, ...item, id: idStr });
            }
          };
          (current.equipments || []).forEach(e => considerEq(e, true));
          rawRemEquip.forEach(re => considerEq(re, false));
          mergedEquip = LabStateBridge.deduplicateEquipments(Array.from(eqMap.values()))
            .filter(e => !LabStateBridge.isEquipmentDeleted(e, combinedDeletedIds));

          const remEqIdSet = new Set(rawRemEquip.map(e => e && String(e.id).trim()).filter(Boolean));
          if (mergedEquip.some(e => !remEqIdSet.has(String(e.id).trim()))) {
            cloudNeedsUpdate = true;
          }

          const combinedDeletedBldAt = mergeTsMap(current.deletedBuildingAt, rm.deletedBuildingAt);
          combinedDeletedBuildingIds = Array.from(new Set(
            (current.deletedBuildingIds || []).concat(Array.isArray(rm.deletedBuildingIds) ? rm.deletedBuildingIds : [])
              .map(x => String(x || '').trim()).filter(Boolean)
          ));
          const bldMap = new Map();
          const considerBld = (b, fromLocal) => {
            if (!b || b.id === undefined || b.id === null) return;
            const idStr = String(b.id).trim();
            const isDel = combinedDeletedBuildingIds.includes(idStr);
            const itemTs = this._parseTime(b.updatedAt);
            const delTs = this._parseTime(combinedDeletedBldAt[idStr]);
            if (isDel) {
              const liveBeatsDelete = (itemTs > delTs && itemTs > 0 && delTs > 0) || (fromLocal && inCooldown && itemTs > 0 && delTs < itemTs);
              if (!liveBeatsDelete) return;
              combinedDeletedBuildingIds = combinedDeletedBuildingIds.filter(d => d !== idStr);
              combinedDeletedBldAt[idStr] = 0;
              cloudNeedsUpdate = true;
            }
            const normName = b.name ? LabStateBridge.normalizeBuildingName(b.name) : b.name;
            if (!fromLocal && b.name && b.name !== normName) remoteHasOlderBuildings = true;
            if (!bldMap.has(idStr)) {
              bldMap.set(idStr, { ...b, name: normName });
            } else {
              const locB = bldMap.get(idStr);
              const locTs = this._parseTime(locB.updatedAt);
              if (itemTs > locTs) bldMap.set(idStr, { ...locB, ...b, name: normName });
              else if (!fromLocal && (b.name !== locB.name || locTs > itemTs)) remoteHasOlderBuildings = true;
            }
          };
          (current.buildings || []).forEach(b => considerBld(b, true));
          const rawRemBlds = Array.isArray(rm.buildings) ? rm.buildings : [];
          rawRemBlds.forEach(rb => considerBld(rb, false));
          const remBldIdSet = new Set(rawRemBlds.map(b => b && String(b.id).trim()).filter(Boolean));
          for (const bidKey of bldMap.keys()) {
            if (!remBldIdSet.has(bidKey)) { cloudNeedsUpdate = true; break; }
          }

          const combinedDeletedUsrAt = mergeTsMap(current.deletedUserAt, rm.deletedUserAt);
          combinedDeletedUserIds = Array.from(new Set(
            (current.deletedUserIds || []).concat(Array.isArray(rm.deletedUserIds) ? rm.deletedUserIds : [])
              .map(x => String(x || '').trim()).filter(Boolean)
          ));
          const userMap = new Map();
          const getUserKey = (u) => u.id !== undefined && u.id !== null && String(u.id).trim() ? String(u.id).trim() : String(u.username || '').toLowerCase();
          const considerUsr = (u, fromLocal) => {
            if (!u || !u.username) return;
            const uidStr = String(u.id || '').trim();
            const isDel = uidStr && combinedDeletedUserIds.includes(uidStr);
            const itemTs = this._parseTime(u.updatedAt);
            const delTs = uidStr ? this._parseTime(combinedDeletedUsrAt[uidStr]) : 0;
            if (isDel) {
              const liveBeatsDelete = (itemTs > delTs && itemTs > 0 && delTs > 0) || (fromLocal && inCooldown && itemTs > 0 && delTs < itemTs);
              if (!liveBeatsDelete) return;
              combinedDeletedUserIds = combinedDeletedUserIds.filter(d => d !== uidStr);
              combinedDeletedUsrAt[uidStr] = 0;
              cloudNeedsUpdate = true;
            }
            const k = getUserKey(u);
            if (!userMap.has(k)) {
              userMap.set(k, { ...u });
            } else {
              const lu = userMap.get(k);
              const lT = this._parseTime(lu.updatedAt);
              const keepLocal = (lT > 0 && lT >= itemTs) || (!fromLocal && inCooldown && this._itemHash(lu) !== this._itemHash(u));
              if (!fromLocal && lT > itemTs) cloudNeedsUpdate = true;
              userMap.set(k, keepLocal ? { ...u, ...lu } : { ...lu, ...u });
            }
          };
          (current.users || []).forEach(u => considerUsr(u, true));
          const rawRemUsers = Array.isArray(rm.users) ? rm.users : [];
          rawRemUsers.forEach(ru => considerUsr(ru, false));
          const remUsrKeySet = new Set(rawRemUsers.filter(u => u && u.username).map(getUserKey));
          for (const uk of userMap.keys()) {
            if (!remUsrKeySet.has(uk)) { cloudNeedsUpdate = true; break; }
          }

          const localTechTs = this._parseTime(current.techniciansUpdatedAt);
          const remTechTs = this._parseTime(rm.techniciansUpdatedAt);
          const keepLocalTech = (localTechTs > 0 && localTechTs >= remTechTs) || (inCooldown && localTechTs > 0);
          if (localTechTs > remTechTs) cloudNeedsUpdate = true;
          const mergedTechs = keepLocalTech
            ? (current.technicians || [])
            : (Array.isArray(rm.technicians) ? rm.technicians : (current.technicians || []));
          const mergedTechTs = keepLocalTech ? current.techniciansUpdatedAt : (rm.techniciansUpdatedAt || current.techniciansUpdatedAt || null);

          const localRepTs = this._parseTime(current.reportersUpdatedAt);
          const remRepTs = this._parseTime(rm.reportersUpdatedAt);
          const keepLocalRep = (localRepTs > 0 && localRepTs >= remRepTs) || (inCooldown && localRepTs > 0);
          if (localRepTs > remRepTs) cloudNeedsUpdate = true;
          const mergedReps = keepLocalRep
            ? (current.reporters || [])
            : (Array.isArray(rm.reporters) ? rm.reporters : (current.reporters || []));
          const mergedRepTs = keepLocalRep ? current.reportersUpdatedAt : (rm.reportersUpdatedAt || current.reportersUpdatedAt || null);

          const audMap = new Map();
          (current.auditLogs || []).forEach(a => { if (a && a.id) audMap.set(String(a.id), a); });
          (Array.isArray(rm.auditLogs) ? rm.auditLogs : []).forEach(a => { if (a && a.id) audMap.set(String(a.id), a); });
          const finalAudit = Array.from(audMap.values()).sort((x, y) => new Date(y.timestamp) - new Date(x.timestamp)).slice(0, 300);

          const remoteHasRotavapPatch = !!(rm.patchesApplied && rm.patchesApplied.rotavap20L_p16_v2);
          const remoteHasCleanupPatch = !!(rm.patchesApplied && rm.patchesApplied.cleanup_test_data_v1);
          const mergedPatches = { ...(rm.patchesApplied || {}), ...(current.patchesApplied || {}) };
          if (!remoteHasRotavapPatch) {
            delete mergedPatches.rotavap20L_p16_v2;
          }
          if (!remoteHasCleanupPatch) {
            delete mergedPatches.cleanup_test_data_v1;
          }
          if (Object.keys(mergedPatches).length > Object.keys(rm.patchesApplied || {}).length) {
            cloudNeedsUpdate = true;
          }

          merged = {
            ...current,
            ...rm,
            bookings: bkRes.list,
            deletedBookingIds: combinedDeletedBookingIds,
            records: recRes.list,
            deletedRecordIds: combinedDeletedRecordIds,
            users: userMap.size > 0 ? Array.from(userMap.values()) : (current.users || []),
            deletedUserIds: combinedDeletedUserIds,
            deletedUserAt: combinedDeletedUsrAt,
            deletedEquipmentIds: combinedDeletedIds,
            deletedEquipmentAt: combinedDeletedEqAt,
            equipments: mergedEquip,
            equipment: mergedEquip,
            deletedBuildingIds: combinedDeletedBuildingIds,
            deletedBuildingAt: combinedDeletedBldAt,
            buildings: Array.from(bldMap.values()),
            technicians: mergedTechs,
            techniciansUpdatedAt: mergedTechTs,
            reporters: mergedReps,
            reportersUpdatedAt: mergedRepTs,
            auditLogs: finalAudit,
            patchesApplied: mergedPatches
          };

          if (LabStateBridge.ensureRotavap20LInP16(merged)) {
            mergedEquip = merged.equipments || [];
            combinedDeletedIds = merged.deletedEquipmentIds || [];
            cloudNeedsUpdate = true;
          }
          if (LabStateBridge.cleanupTestDataV1(merged)) {
            mergedEquip = merged.equipments || [];
            combinedDeletedIds = merged.deletedEquipmentIds || [];
            combinedDeletedBuildingIds = merged.deletedBuildingIds || [];
            combinedDeletedUserIds = merged.deletedUserIds || [];
            cloudNeedsUpdate = true;
          }
        }

        const mergedAutoFinished = LabStateBridge.autoFinishExpiredBookings(merged);
        if (mergedAutoFinished) cloudNeedsUpdate = true;

        const mergedSig = this.getSignature(merged);
        if (mergedSig !== curSig) {
          LabStateBridge.saveStateFromRemote(merged);
          window.dispatchEvent(new CustomEvent('labRemoteSync', { detail: merged }));
        }

        if (hasLegacyArrays && !this._migrating) {
          this._migrating = true;
          setTimeout(async () => {
            try { await this.syncToCloud(LabStateBridge.getState(), { forceFull: true }); }
            finally { this._migrating = false; }
          }, 1200);
          return;
        }

        const needsRepair = cloudNeedsUpdate || remoteHasOlderBuildings ||
          (remoteMaster && (
            rawRemEquip.length > mergedEquip.length ||
            (rm.deletedEquipmentIds || []).length < combinedDeletedIds.length ||
            (rm.deletedRecordIds || []).length < combinedDeletedRecordIds.length ||
            (rm.deletedBookingIds || []).length < combinedDeletedBookingIds.length ||
            (rm.deletedBuildingIds || []).length < combinedDeletedBuildingIds.length ||
            (rm.deletedUserIds || []).length < combinedDeletedUserIds.length
          ));
        if (needsRepair && this._lastCleanedSig !== mergedSig) {
          this._lastCleanedSig = mergedSig;
          if (this._cloudCleanTimeout) clearTimeout(this._cloudCleanTimeout);
          this._cloudCleanTimeout = setTimeout(() => this.syncToCloud(merged, { forceFull: true }), 1500);
        }
      };

      try {

        this.db.collection('lab_suite').doc('current_state').onSnapshot((doc) => {
          if (doc.metadata && doc.metadata.hasPendingWrites) return;
          if (!doc.exists) return;
          const remoteData = doc.data();
          if (!remoteData) return;
          delete remoteData.lastUpdated;
          const legacyBk = Array.isArray(remoteData.bookings) ? remoteData.bookings : [];
          const legacyRec = Array.isArray(remoteData.records) ? remoteData.records : [];
          const hasLegacy = legacyBk.length > 0 || legacyRec.length > 0 || (remoteData.schemaVersion || 1) < this.SCHEMA_VERSION;
          delete remoteData.bookings;
          delete remoteData.records;
          this._lastMasterHash = this._itemHash(remoteData);
          applyRemoteMerge(remoteData, legacyBk, legacyRec, hasLegacy);
        }, (err) => console.warn("[LabFirebase] Master listener notice:", err));

        this.db.collection('lab_bookings').onSnapshot((snap) => {
          if (snap.metadata && snap.metadata.hasPendingWrites) return;
          const remoteBookings = [];
          snap.forEach(doc => {
            const d = doc.data();
            if (d) {
              const item = { ...d, id: String(d.id || doc.id) };
              remoteBookings.push(item);
              this._syncedBookingHashes.set(item.id, this._itemHash(item));
            }
          });
          if (remoteBookings.length > 0) applyRemoteMerge(null, remoteBookings, null, false);
        }, (err) => console.warn("[LabFirebase] Bookings listener notice:", err));

        this.db.collection('lab_records').onSnapshot((snap) => {
          if (snap.metadata && snap.metadata.hasPendingWrites) return;
          const remoteRecords = [];
          snap.forEach(doc => {
            const d = doc.data();
            if (d) {
              const item = { ...d, id: String(d.id || doc.id) };
              remoteRecords.push(item);
              this._syncedRecordHashes.set(item.id, this._itemHash(item));
            }
          });
          if (remoteRecords.length > 0) applyRemoteMerge(null, null, remoteRecords, false);
        }, (err) => console.warn("[LabFirebase] Records listener notice:", err));

        this.listenToPresence();
        const active = LabAuth.getCurrentUser();
        if (active) this.updatePresence(active);
      } catch (e) { }
    }
  };

  const LabAvatar = {
    _colors: [
      ['#0F766E', '#14B8A6'],
      ['#0284C7', '#38BDF8'],
      ['#4F46E5', '#818CF8'],
      ['#7C3AED', '#A78BFA'],
      ['#C026D3', '#F472B6'],
      ['#E11D48', '#FB7185'],
      ['#D97706', '#FBBF24'],
      ['#059669', '#34D399']
    ],

    getColorPair(nameOrId) {
      const str = String(nameOrId || 'user');
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
      }
      const idx = Math.abs(hash) % this._colors.length;
      return this._colors[idx];
    },

    getInitials(name) {
      if (!name) return 'US';
      let clean = String(name).split('@')[0];
      clean = clean.replace(/^(นาย|นางสาว|นาง|ดร\.|อาจารย์|dr\.|mr\.|mrs\.|ms\.)\s*/i, '').trim();
      const parts = clean.split(/\s+/).filter(Boolean);
      if (parts.length >= 2) {
        const first = parts[0].charAt(0);
        const last = parts[parts.length - 1].charAt(0);
        return (first + last).toUpperCase();
      }
      const caps = clean.match(/[A-Z]/g);
      if (caps && caps.length >= 2) {
        return (caps[0] + caps[caps.length - 1]).toUpperCase();
      }
      return clean.substring(0, 2).toUpperCase();
    },

    renderAvatar(user, size = 36, showOnlineDot = true) {
      if (!user) return '';
      if (typeof size === 'string') {
        const map = { sm: 28, md: 36, lg: 48, xl: 64 };
        size = map[size.toLowerCase()] || parseInt(size, 10) || 36;
      }
      const [c1, c2] = this.getColorPair(user.username || user.name);
      const initials = LabSmart.escapeHtml(this.getInitials(user.name || user.username));
      const dotSize = Math.max(8, Math.round(size * 0.28));
      const fontSize = Math.round(size * 0.38);
      const safeTitle = LabSmart.escapeHtml(`${user.name || user.username} (${user.role || 'user'})`);

      return `
        <div class="lab-avatar-wrap inline-flex items-center justify-center relative" style="width: ${size}px; height: ${size}px; flex-shrink: 0; cursor: pointer;" title="${safeTitle}">
          <div class="lab-avatar flex items-center justify-center" style="width: ${size}px; height: ${size}px; border-radius: 50%; background: linear-gradient(135deg, ${c1}, ${c2}); color: #ffffff; font-weight: 800; font-size: ${fontSize}px; text-transform: uppercase; box-shadow: 0 2px 8px rgba(0,0,0,0.15); border: 2px solid rgba(255,255,255,0.85); user-select: none;">
            ${initials}
          </div>
          ${showOnlineDot ? `<span style="position: absolute; bottom: 0; right: 0; width: ${dotSize}px; height: ${dotSize}px; border-radius: 50%; background: #10B981; border: 2px solid #ffffff; box-shadow: 0 0 4px #10B981;"></span>` : ''}
        </div>
      `;
    },

    renderActivePresenceStack(users = [], maxDisplay = 4) {
      if (!Array.isArray(users) || users.length === 0) return '';
      const displayUsers = users.slice(0, maxDisplay);
      const remaining = users.length - maxDisplay;
      const safeList = LabSmart.escapeHtml(users.map(u => u.name || u.username).join(', '));

      let html = `<div class="lab-presence-stack flex items-center" style="display: inline-flex; align-items: center; margin-right: 0.5rem;" title="${users.length} active user(s) online: ${safeList}">`;
      displayUsers.forEach((u, i) => {
        const [c1, c2] = this.getColorPair(u.username || u.name);
        const init = LabSmart.escapeHtml(this.getInitials(u.name || u.username));
        const safeUserTitle = LabSmart.escapeHtml(u.name || u.username);
        html += `
          <div style="width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(135deg, ${c1}, ${c2}); color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; border: 2px solid #ffffff; margin-left: ${i > 0 ? '-8px' : '0'}; box-shadow: 0 2px 4px rgba(0,0,0,0.1); position: relative; z-index: ${10 - i};" title="${safeUserTitle}">
            ${init}
          </div>
        `;
      });
      if (remaining > 0) {
        html += `
          <div style="width: 28px; height: 28px; border-radius: 50%; background: #64748B; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; border: 2px solid #ffffff; margin-left: -8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); z-index: 1;" title="and ${remaining} more">
            +${remaining}
          </div>
        `;
      }
      html += `<span class="hidden lg:inline-flex items-center ml-2 text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block mr-1 animate-pulse"></span>${users.length} Online</span>`;
      html += `</div>`;
      return html;
    }
  };

  const LabFullscreen = {
    isNativeFullscreen() {
      return !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
    },

    isActive() {
      return this.isNativeFullscreen() || document.documentElement.classList.contains('lab-fullscreen-active');
    },

    updateButtonsUI() {
      const active = this.isActive();
      document.documentElement.classList.toggle('lab-fullscreen-active', active);
      document.body?.classList.toggle('lab-fullscreen-active', active);

      const btns = document.querySelectorAll('.lab-fullscreen-btn');
      btns.forEach(btn => {
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.title = active ? 'Exit Fullscreen' : 'Enter Fullscreen';
        const icon = btn.querySelector('i');
        if (icon) {
          icon.className = active ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
        }
        const label = btn.querySelector('.fs-btn-label');
        if (label) {
          label.textContent = active ? 'Exit Full' : 'Fullscreen';
        }
      });

      setTimeout(() => {
        try {
          window.dispatchEvent(new Event('resize'));
        } catch (e) { }
      }, 120);
    },

    async toggle() {
      LabHaptic.tap();
      const currentlyActive = this.isActive();
      const docEl = document.documentElement;

      if (!currentlyActive) {
        document.documentElement.classList.add('lab-fullscreen-active');
        document.body?.classList.add('lab-fullscreen-active');
        try {
          if (docEl.requestFullscreen) {
            await docEl.requestFullscreen();
          } else if (docEl.webkitRequestFullscreen) {
            docEl.webkitRequestFullscreen();
          } else if (docEl.msRequestFullscreen) {
            docEl.msRequestFullscreen();
          }
        } catch (e) {

        }
        this.updateButtonsUI();
        LabAlert.toast('info', 'Fullscreen mode enabled', 1400);
      } else {
        document.documentElement.classList.remove('lab-fullscreen-active');
        document.body?.classList.remove('lab-fullscreen-active');
        try {
          if (this.isNativeFullscreen()) {
            if (document.exitFullscreen) {
              await document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
              document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
              document.msExitFullscreen();
            }
          }
        } catch (e) { }
        this.updateButtonsUI();
        LabAlert.toast('info', 'Exited fullscreen mode', 1400);
      }
    },

    init() {
      const onFsChange = () => {
        const nativeFs = this.isNativeFullscreen();
        if (!nativeFs && this._wasNativeFs) {
          document.documentElement.classList.remove('lab-fullscreen-active');
          document.body?.classList.remove('lab-fullscreen-active');
        }
        this._wasNativeFs = nativeFs;
        this.updateButtonsUI();
      };
      document.addEventListener('fullscreenchange', onFsChange);
      document.addEventListener('webkitfullscreenchange', onFsChange);
      this.updateButtonsUI();
    }
  };

  const LabCommandBar = {
    _el: null,
    _input: null,
    _list: null,
    _items: [],
    _activeIndex: 0,
    _lastFocus: null,

    _isBookPlus() {
      return !!(window.app && typeof window.app.showView === 'function');
    },

    _isCarePlus() {
      return typeof window.showPage === 'function';
    },

    getActions() {
      const isAdmin = LabAuth.isAdmin();
      const actions = [];

      if (this._isBookPlus()) {
        actions.push(
          { id: 'bp-dash', label: 'Go to Dashboard', icon: 'fa-solid fa-chart-line', hint: 'View', run: () => window.app.showView('dashboard-view') },
          { id: 'bp-eq', label: 'Go to Equipments', icon: 'fa-solid fa-microscope', hint: 'View', run: () => window.app.showView('equipment-view') },
          { id: 'bp-dt', label: 'Go to Data Table', icon: 'fa-solid fa-table-list', hint: 'View', run: () => window.app.showView('data-table-view') },
          { id: 'bp-new', label: 'New Equipment Booking', icon: 'fa-solid fa-calendar-plus', hint: 'Action', run: () => window.app.openAddEntry && window.app.openAddEntry() },
          { id: 'bp-alerts', label: 'Open Notifications & Schedule', icon: 'fa-solid fa-bell', hint: 'Modal', run: () => window.app.showWarningsModal && window.app.showWarningsModal() },
          { id: 'bp-reset', label: 'Reset Active Filters', icon: 'fa-solid fa-rotate-left', hint: 'Filter', run: () => {
            if (window.app.clearEquipmentFilters) window.app.clearEquipmentFilters();
            if (window.app.clearDataTableFilters) window.app.clearDataTableFilters();
          } },
          { id: 'bp-switch', label: 'Switch to MPIR Lab Care+', icon: 'fa-solid fa-screwdriver-wrench', hint: 'Suite', run: () => { LabAuth.syncSession(); window.location.href = 'CarePlus.html'; } }
        );
        if (isAdmin) {
          actions.push(
            { id: 'bp-admin', label: 'Go to Admin Console', icon: 'fa-solid fa-sliders', hint: 'Admin', run: () => window.app.showView('admin-view') },
            { id: 'bp-backup', label: 'Export Unified Backup (.json)', icon: 'fa-solid fa-download', hint: 'Admin', run: () => (window.app.exportBackup ? window.app.exportBackup() : LabStateBridge.exportCombinedBackup()) }
          );
        }
        actions.push(
          { id: 'bp-pwd', label: 'Change Password', icon: 'fa-solid fa-key', hint: 'Account', run: () => window.app.openChangePasswordModal && window.app.openChangePasswordModal() }
        );
      } else if (this._isCarePlus()) {
        actions.push(
          { id: 'cp-dash', label: 'Go to Dashboard', icon: 'fa-solid fa-chart-line', hint: 'View', run: () => window.showPage('dashboard') },
          { id: 'cp-rec', label: 'Go to Maintenance Records', icon: 'fa-solid fa-table-list', hint: 'View', run: () => window.showPage('records') },
          { id: 'cp-add', label: 'Add Maintenance / Calibration Record', icon: 'fa-solid fa-plus-circle', hint: 'Action', run: () => window.showPage('addRecord') },
          { id: 'cp-alerts', label: 'Open 90-Day Maintenance Alerts', icon: 'fa-solid fa-bell', hint: 'Modal', run: () => typeof window.openUpcomingModal === 'function' && window.openUpcomingModal() },
          { id: 'cp-reset', label: 'Reset Records Filters', icon: 'fa-solid fa-rotate-left', hint: 'Filter', run: () => typeof window.clearFilters === 'function' && window.clearFilters() },
          { id: 'cp-switch', label: 'Switch to MPIR Lab Book+', icon: 'fa-solid fa-book', hint: 'Suite', run: () => { LabAuth.syncSession(); window.location.href = 'index.html'; } }
        );
        if (isAdmin) {
          actions.push(
            { id: 'cp-admin', label: 'Go to Admin Settings', icon: 'fa-solid fa-sliders', hint: 'Admin', run: () => window.showPage('settings') },
            { id: 'cp-backup', label: 'Export Unified Backup (.json)', icon: 'fa-solid fa-download', hint: 'Admin', run: () => (typeof window.backupData === 'function' ? window.backupData() : LabStateBridge.exportCombinedBackup()) }
          );
        }
        actions.push(
          { id: 'cp-pwd', label: 'Change Password', icon: 'fa-solid fa-key', hint: 'Account', run: () => typeof window.openChangePasswordModal === 'function' && window.openChangePasswordModal() }
        );
      }

      actions.push(
        { id: 'suite-fs', label: 'Toggle Fullscreen Mode', icon: 'fa-solid fa-expand', hint: 'Display', run: () => LabFullscreen.toggle() }
      );
      return actions;
    },

    _ensureDom() {
      if (this._el) return;
      const backdrop = document.createElement('div');
      backdrop.id = 'lab-command-bar';
      backdrop.className = 'lab-cmd-backdrop hidden';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-label', 'Quick Command Palette');
      backdrop.innerHTML = `
        <div class="lab-cmd-dialog">
          <div class="lab-cmd-input-wrap">
            <i class="fa-solid fa-magnifying-glass" style="color: var(--color-text-muted);"></i>
            <input type="text" class="lab-cmd-input" id="lab-cmd-search" placeholder="Type a command or jump to view..." autocomplete="off" aria-label="Search commands">
            <span class="lab-cmd-kbd">ESC</span>
          </div>
          <div class="lab-cmd-list" id="lab-cmd-list" role="listbox"></div>
          <div class="lab-cmd-footer">
            <span><kbd class="lab-cmd-kbd">↑↓</kbd> Navigate · <kbd class="lab-cmd-kbd">Enter</kbd> Select</span>
            <span><kbd class="lab-cmd-kbd">/</kbd> Focus Search</span>
          </div>
        </div>
      `;
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) this.close();
      });
      document.body.appendChild(backdrop);

      this._el = backdrop;
      this._input = backdrop.querySelector('#lab-cmd-search');
      this._list = backdrop.querySelector('#lab-cmd-list');

      this._input.addEventListener('input', () => {
        this._activeIndex = 0;
        this.renderList();
      });

      this._input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (this._items.length > 0) {
            this._activeIndex = (this._activeIndex + 1) % this._items.length;
            this._updateActiveItem();
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (this._items.length > 0) {
            this._activeIndex = (this._activeIndex - 1 + this._items.length) % this._items.length;
            this._updateActiveItem();
          }
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.execute(this._activeIndex);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          this.close();
        }
      });
    },

    _updateActiveItem() {
      if (!this._list) return;
      const btns = this._list.querySelectorAll('.lab-cmd-item');
      btns.forEach((b, idx) => {
        const isActive = idx === this._activeIndex;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', isActive ? 'true' : 'false');
        if (isActive && typeof b.scrollIntoView === 'function') {
          b.scrollIntoView({ block: 'nearest' });
        }
      });
    },

    renderList() {
      if (!this._list) return;
      const q = (this._input ? this._input.value : '').trim().toLowerCase();
      const all = this.getActions();
      this._items = q ? all.filter(a => a.label.toLowerCase().includes(q) || (a.hint || '').toLowerCase().includes(q)) : all;

      if (this._items.length === 0) {
        this._list.innerHTML = `<div style="padding: 1.5rem 1rem; text-align: center; font-size: 0.82rem; color: var(--color-text-muted);">No matching commands found.</div>`;
        return;
      }

      if (this._activeIndex >= this._items.length) this._activeIndex = 0;

      this._list.innerHTML = this._items.map((item, idx) => `
        <button type="button" class="lab-cmd-item${idx === this._activeIndex ? ' active' : ''}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === this._activeIndex ? 'true' : 'false'}">
          <span style="display:flex; align-items:center; gap:0.65rem;">
            <i class="${LabSmart.escapeHtml(item.icon)}" style="width:16px; text-align:center; color: var(--color-brand-primary);"></i>
            <span>${LabSmart.escapeHtml(item.label)}</span>
          </span>
          <span class="lab-cmd-kbd">${LabSmart.escapeHtml(item.hint || '')}</span>
        </button>
      `).join('');

      this._list.querySelectorAll('.lab-cmd-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-cmd-idx'), 10);
          this.execute(idx);
        });
      });
    },

    execute(idx) {
      const item = this._items[idx];
      if (!item) return;
      this.close();
      try {
        LabHaptic.tap();
        item.run();
      } catch (e) { }
    },

    isOpen() {
      return !!(this._el && !this._el.classList.contains('hidden'));
    },

    open() {
      if (!LabAuth.getCurrentUser()) return;
      this._ensureDom();
      this._lastFocus = document.activeElement;
      this._activeIndex = 0;
      this._input.value = '';
      this.renderList();
      this._el.classList.remove('hidden');
      setTimeout(() => this._input && this._input.focus(), 10);
    },

    close() {
      if (!this._el) return;
      this._el.classList.add('hidden');
      if (this._lastFocus && typeof this._lastFocus.focus === 'function') {
        try { this._lastFocus.focus(); } catch (e) { }
      }
      this._lastFocus = null;
    },

    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }
  };

  const LabKeyboardUX = {
    _inited: false,

    _isVisible(el) {
      if (!el || el.classList.contains('hidden')) return false;
      const st = window.getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden') return false;
      return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
    },

    getTopmostModal() {
      if (LabCommandBar.isOpen()) return LabCommandBar._el;
      const candidates = Array.from(document.querySelectorAll('[role="dialog"], .modal'));
      const openModals = candidates.filter(m => {
        if (m.id === 'lab-command-bar') return false;
        if (m.classList.contains('hidden')) return false;
        if (m.style && m.style.display === 'none') return false;
        return this._isVisible(m);
      });
      return openModals.length > 0 ? openModals[openModals.length - 1] : null;
    },

    closeTopmostModal() {
      if (LabCommandBar.isOpen()) {
        LabCommandBar.close();
        return true;
      }
      const modal = this.getTopmostModal();
      if (!modal) return false;

      const id = modal.id || '';
      const careClosers = {
        changePasswordModal: 'closeChangePasswordModal',
        firebaseConfigModal: 'closeFirebaseConfigModal',
        calendarModal: 'closeCalendarModal',
        poViewerModal: 'closePOViewerModal',
        historyModal: 'closeHistoryModal',
        upcomingModal: 'closeUpcomingModal'
      };
      if (careClosers[id] && typeof window[careClosers[id]] === 'function') {
        window[careClosers[id]]();
        return true;
      }
      if (id.startsWith('modal-') && window.app && typeof window.app.closeModal === 'function') {
        window.app.closeModal(id.replace(/^modal-/, ''));
        if (id === 'modal-docs') modal.style.display = 'none';
        return true;
      }
      modal.classList.add('hidden');
      if (modal.style && modal.style.display && modal.style.display !== 'none') {
        modal.style.display = 'none';
      }
      return true;
    },

    focusVisibleSearch() {
      const priorityIds = ['search-input', 'log-search-input', 'filterSearch', 'calModalSearch', 'upcomingSearchInput', 'admin-users-search', 'adminEquipSearch'];
      for (const id of priorityIds) {
        const el = document.getElementById(id);
        if (el && this._isVisible(el)) {
          el.focus();
          if (typeof el.select === 'function') el.select();
          return true;
        }
      }
      const fallback = Array.from(document.querySelectorAll('input[type="search"], input[placeholder*="Search" i]')).find(el => this._isVisible(el));
      if (fallback) {
        fallback.focus();
        return true;
      }
      return false;
    },

    init() {
      if (this._inited) return;
      this._inited = true;

      document.addEventListener('keydown', (e) => {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || !!(e.target && e.target.isContentEditable);

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          LabCommandBar.toggle();
          return;
        }

        if (e.key === 'Escape') {
          if (document.querySelector('.swal2-container')) return;
          if (this.closeTopmostModal()) {
            e.preventDefault();
          }
          return;
        }

        if (e.key === '/' && !isTyping && !e.ctrlKey && !e.metaKey && !e.altKey) {
          if (LabCommandBar.isOpen()) return;
          if (this.focusVisibleSearch()) {
            e.preventDefault();
          }
          return;
        }

        if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.getAttribute && e.target.getAttribute('role') === 'button') {
          if (tag !== 'BUTTON' && tag !== 'A' && tag !== 'INPUT') {
            e.preventDefault();
            e.target.click();
          }
          return;
        }

        if (e.key === 'Tab') {
          const modal = this.getTopmostModal();
          if (!modal) return;
          const focusables = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
            .filter(el => this._isVisible(el));
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    LabTheme.init();
    LabFullscreen.init();
    LabKeyboardUX.init();
    LabStateBridge.hydrateFromIDB().finally(() => {
      if (LabFirebase.isConfigured()) LabFirebase.init();
    });
  });

  window.addEventListener('beforeunload', () => {
    try {
      if (window.LabStateBridge) LabStateBridge.flushSync(true);
      const cur = LabAuth.getCurrentUser();
      if (cur && window.LabFirebase) {
        LabFirebase.clearPresence(cur);
      }
    } catch (e) { }
  });
  window.addEventListener('pagehide', () => {
    try {
      if (window.LabStateBridge) LabStateBridge.flushSync(true);
      const cur = LabAuth.getCurrentUser();
      if (cur && window.LabFirebase) {
        LabFirebase.clearPresence(cur);
      }
    } catch (e) { }
  });

  window.SEED_DATA = SEED_DATA;
  window.LabCompressor = LabCompressor;
  window.LabPoStorage = LabPoStorage;
  window.LabStateBridge = LabStateBridge;
  window.LabAuth = LabAuth;
  window.LabAudio = LabAudio;
  window.LabHaptic = LabHaptic;
  window.LabTheme = LabTheme;
  window.LabAlert = LabAlert;
  window.LabSmart = LabSmart;
  window.LabFirebase = LabFirebase;
  window.LabAvatar = LabAvatar;
  window.LabFullscreen = LabFullscreen;
  window.LabCommandBar = LabCommandBar;
  window.LabKeyboardUX = LabKeyboardUX;
  if (typeof window.escapeHtml !== 'function') {
    window.escapeHtml = (s) => LabSmart.escapeHtml(s);
  }

})(window);

