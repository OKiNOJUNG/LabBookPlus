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
      { id: "EQ-007", name: "20L Rotary evaporator", building_id: 6, serial: "RE-020", custodian: "Ratchaniwan Jaemsaeng" },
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

    trackDeletedUserId(id) {
      if (id === undefined || id === null) return;
      const strId = String(id).trim();
      if (!strId) return;
      try {
        const state = this.getStateInternal();
        let deletedIds = Array.isArray(state.deletedUserIds) ? [...state.deletedUserIds] : [];
        if (!deletedIds.includes(strId)) deletedIds.push(strId);
        const remaining = (state.users || []).filter(u => u && String(u.id).trim() !== strId);
        const updated = { ...state, deletedUserIds: deletedIds, users: remaining };
        const saved = this.saveState(updated);
        if (typeof this.flushSync === 'function') this.flushSync();
        return saved;
      } catch (e) {
        console.warn("[LabStateBridge] trackDeletedUserId error:", e);
      }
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
        const curBuildings = state.buildings || [];
        const remaining = curBuildings.filter(b => b && String(b.id).trim() !== strId);
        const updated = {
          ...state,
          deletedBuildingIds: deletedIds,
          buildings: remaining
        };
        const saved = this.saveState(updated);
        if (typeof this.flushSync === 'function') {
          this.flushSync();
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

    deleteEquipment(id, name = '') {
      const targetId = String(id || '').trim();
      if (!targetId) return null;

      const state = this.getStateInternal();
      let deletedIds = Array.isArray(state.deletedEquipmentIds) ? [...state.deletedEquipmentIds] : [];

      if (!deletedIds.includes(targetId)) deletedIds.push(targetId);
      const m = targetId.match(/^(?:EQ-)?(\d+)$/i);
      if (m) {
        const num = parseInt(m[1], 10);
        const p1 = 'EQ-' + String(num).padStart(3, '0');
        const p2 = 'EQ-' + String(num);
        const p3 = String(num);
        if (!deletedIds.includes(p1)) deletedIds.push(p1);
        if (!deletedIds.includes(p2)) deletedIds.push(p2);
        if (!deletedIds.includes(p3)) deletedIds.push(p3);
      }

      const curEquip = state.equipments || state.equipment || [];
      const remainingEquip = curEquip.filter(e => !this.isEquipmentDeleted(e, deletedIds));

      const updated = {
        ...state,
        deletedEquipmentIds: deletedIds,
        equipments: remainingEquip,
        equipment: remainingEquip
      };

      const saved = this.saveState(updated);
      if (typeof this.flushSync === 'function') {
        this.flushSync();
      }
      return saved;
    },

    unblockEquipment(id) {
      const targetId = String(id || '').trim();
      if (!targetId) return;
      try {
        const state = this.getStateInternal();
        let deletedIds = Array.isArray(state.deletedEquipmentIds) ? [...state.deletedEquipmentIds] : [];
        const targetLower = targetId.toLowerCase();
        const m = targetLower.match(/^(?:eq-)?(\d+)$/);
        const num = m ? parseInt(m[1], 10) : null;
        deletedIds = deletedIds.filter(del => {
          const d = String(del || '').trim().toLowerCase();
          if (d === targetLower) return false;
          if (num !== null) {
            const dm = d.match(/^(?:eq-)?(\d+)$/);
            if (dm && parseInt(dm[1], 10) === num) return false;
          }
          return true;
        });
        state.deletedEquipmentIds = deletedIds;
        this.saveState(state);
      } catch (e) {
        console.warn("[LabStateBridge] unblockEquipment error:", e);
      }
    },

    deleteRecordById(id) {
      const state = this.getStateInternal();
      let deletedIds = Array.isArray(state.deletedRecordIds) ? [...state.deletedRecordIds] : [];
      const strId = String(id).trim();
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
      if (typeof this.flushSync === 'function') {
        this.flushSync();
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
          if (!/^EQ-\d+$/i.test(existing.id) && /^EQ-\d+$/i.test(rawId)) {
            existing.id = rawId;
          } else if (!existing.id && rawId) {
            existing.id = rawId;
          }
          if (rawName && !existing.name) {
            existing.name = rawName;
          }
          if ((existing.building_id === undefined || existing.building_id === null) && item.building_id !== undefined) {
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
        if (cur._idbFull || idbBk > curBk || idbRec > curRec) {
          const merged = { ...cur, ...idbState, _idbFull: false };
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

        if (Array.isArray(state.auditLogs) && state.auditLogs.length > 0) {
          if (!Array.isArray(state.deletedEquipmentIds)) state.deletedEquipmentIds = [];
          let addedFromAudit = false;
          state.auditLogs.forEach(log => {
            if (log && typeof log === 'object' && (log.action === 'Delete Equipment' || log.action === 'ลบเครื่องมือ') && log.details) {
              const rawDetails = String(log.details);
              const match = rawDetails.match(/(?:ลบเครื่องมือ|Deleted\s+equipment)\s*["']?([^"']+)["']?/i);
              const rawTarget = match ? match[1].trim() : rawDetails.replace(/^Delete\s*Equipment\s*[:\-]?\s*/i, '').trim();
              if (rawTarget) {

                const isCurrentlyActive = (eqList || []).some(e =>
                  String(e.id || '').toLowerCase() === rawTarget.toLowerCase() ||
                  String(e.name || '').toLowerCase() === rawTarget.toLowerCase()
                );
                if (isCurrentlyActive) {
                  return;
                }
                const found = (eqList || []).find(e =>
                  String(e.id || '').toLowerCase() === rawTarget.toLowerCase() ||
                  String(e.name || '').toLowerCase() === rawTarget.toLowerCase()
                ) || SEED_DATA.equipments.find(e =>
                  String(e.id || '').toLowerCase() === rawTarget.toLowerCase() ||
                  String(e.name || '').toLowerCase() === rawTarget.toLowerCase()
                );
                const targetId = found ? found.id : (rawTarget.startsWith('EQ-') || /^\d+$/.test(rawTarget) ? rawTarget : null);
                if (targetId && !this.isEquipmentDeleted(targetId, state.deletedEquipmentIds)) {
                  state.deletedEquipmentIds.push(String(targetId));
                  const m = String(targetId).match(/^(?:EQ-)?(\d+)$/i);
                  if (m) {
                    const num = parseInt(m[1], 10);
                    state.deletedEquipmentIds.push('EQ-' + String(num).padStart(3, '0'));
                    state.deletedEquipmentIds.push('EQ-' + String(num));
                    state.deletedEquipmentIds.push(String(num));
                  }
                  addedFromAudit = true;
                }
              }
            }
          });
          if (addedFromAudit) {
            state.deletedEquipmentIds = Array.from(new Set(state.deletedEquipmentIds));
            const beforeLen = eqList.length;
            eqList = eqList.filter(e => !this.isEquipmentDeleted(e, state.deletedEquipmentIds));
            if (eqList.length !== beforeLen) {
              state.equipments = eqList;
              state.equipment = eqList;
            }
            modified = true;
          }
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
          LabFirebase.syncToCloud(current);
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

        let targetBuildings = partialOrFull.buildings || merged.buildings;
        if (Array.isArray(targetBuildings)) {
          const explicitlyPresent = new Set();
          targetBuildings.forEach(b => {
            if (!b) return;
            if (b.id !== undefined && b.id !== null) explicitlyPresent.add(String(b.id).trim());
          });
          combinedDeletedBuildings = combinedDeletedBuildings.filter(del => !explicitlyPresent.has(del));
          merged.deletedBuildingIds = combinedDeletedBuildings;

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
          if (Array.isArray(merged.buildings)) {
            merged.buildings = merged.buildings.filter(b => b && !combinedDeletedBuildings.includes(String(b.id).trim()));
          }
        }

        let targetEquip = partialOrFull.equipments || partialOrFull.equipment || merged.equipments || merged.equipment;
        if (Array.isArray(targetEquip)) {
          const explicitlyPresent = new Set();
          targetEquip.forEach(e => {
            if (!e) return;
            if (e.id) explicitlyPresent.add(String(e.id).trim().toLowerCase());
            if (e.name) explicitlyPresent.add(String(e.name).trim().toLowerCase());
            const m = String(e.id || '').match(/^(?:eq-)?(\d+)$/i);
            if (m) explicitlyPresent.add(String(parseInt(m[1], 10)));
          });

          combinedDeleted = combinedDeleted.filter(del => {
            const lowerDel = String(del || '').trim().toLowerCase();
            if (explicitlyPresent.has(lowerDel)) return false;
            const mDel = lowerDel.match(/^(?:eq-)?(\d+)$/i);
            if (mDel && explicitlyPresent.has(String(parseInt(mDel[1], 10)))) return false;
            return true;
          });
          merged.deletedEquipmentIds = combinedDeleted;

          targetEquip = this.deduplicateEquipments(targetEquip);
          if (combinedDeleted.length > 0) {
            targetEquip = targetEquip.filter(e => !this.isEquipmentDeleted(e, combinedDeleted));
          }
          merged.equipments = targetEquip;
          merged.equipment = targetEquip;
        } else {
          merged.deletedEquipmentIds = combinedDeleted;
        }

        let combinedDeletedUsers = Array.from(new Set(
          (isRestore ? [] : (Array.isArray(current.deletedUserIds) ? current.deletedUserIds : []))
            .concat(Array.isArray(partialOrFull.deletedUserIds) ? partialOrFull.deletedUserIds : [])
            .map(x => String(x || '').trim())
            .filter(Boolean)
        ));
        let targetUsers = partialOrFull.users || merged.users;
        if (Array.isArray(targetUsers)) {
          const explicitlyPresentUsers = new Set();
          targetUsers.forEach(u => {
            if (u && u.id !== undefined && u.id !== null) explicitlyPresentUsers.add(String(u.id).trim());
          });
          combinedDeletedUsers = combinedDeletedUsers.filter(del => !explicitlyPresentUsers.has(del));
          merged.deletedUserIds = combinedDeletedUsers;
          merged.users = targetUsers.filter(u => u && !combinedDeletedUsers.includes(String(u.id).trim()));
        } else {
          merged.deletedUserIds = combinedDeletedUsers;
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

    async exportCombinedBackup() {
      try {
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
                const recMap = new Map((state.records || []).map(r => [String(r.id), r]));
                cloudState.records.forEach(cr => {
                  if (!cr || cr.id == null) return;
                  const k = String(cr.id);
                  const loc = recMap.get(k);
                  if (!loc || LabFirebase._parseTime(cr.updatedAt) > LabFirebase._parseTime(loc.updatedAt)) recMap.set(k, cr);
                });
                state.records = Array.from(recMap.values());
              }
              const cloudEquip = Array.isArray(cloudState.equipments) ? cloudState.equipments : (Array.isArray(cloudState.equipment) ? cloudState.equipment : null);
              if (cloudEquip && cloudEquip.length > 0) {
                state.equipments = this.deduplicateEquipments([...(state.equipments || []), ...cloudEquip]);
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
          building_id: eq.building_id || eq.location_id || 1,
          serial: eq.serial || '-',
          custodian: eq.custodian || '-'
        }));

        const auditData = (Array.isArray(state.auditLogs) && state.auditLogs.length > 0)
          ? state.auditLogs
          : (() => { try { return JSON.parse(localStorage.getItem('carePlusAuditLog') || '[]'); } catch { return []; } })();

        const attachmentRecords = Object.keys(poFilesDb || {}).length;
        const backupPayload = {
          metadata: {
            system: "Lab Book+ & Lab Care+ Unified Enterprise",
            version: "2.2-unified",
            exportedAt: new Date().toISOString(),
            exportedBy: currentUser ? currentUser.username : 'admin',
            totalBookings: (state.bookings || []).length,
            totalRecords: (state.records || []).length,
            totalEquipments: exportEquipments.length,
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
          deletedEquipmentIds: state.deletedEquipmentIds || [],
          deletedUserIds: state.deletedUserIds || [],
          techniciansUpdatedAt: state.techniciansUpdatedAt || null,
          reportersUpdatedAt: state.reportersUpdatedAt || null,
          poFilesDb: poFilesDb || {}
        };

        const blob = new Blob([JSON.stringify(backupPayload)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `LabSuite_Unified_Backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        LabAlert.toast('success', `Backup saved (${backupPayload.bookings.length} bookings, ${backupPayload.records.length} records, ${attachmentRecords} attachment sets).`);
        return true;
      } catch (err) {
        console.error("exportCombinedBackup error:", err);
        LabAlert.error('Failed to create backup file.', 'Backup Failed');
        return false;
      }
    },

    async importCombinedBackup(fileOrJson, onSuccess) {
      try {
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
        if (!hasUsers && !hasEquip && !hasRecords && !hasBookings) {
          throw new Error("JSON file structure is not a valid Lab Suite backup");
        }

        const currentState = this.getState();

        let importedUsers = [];
        if (Array.isArray(payload.users)) {
          importedUsers = payload.users;
        } else if (payload.users && typeof payload.users === 'object') {
          importedUsers = Object.entries(payload.users).map(([k, v], idx) => ({
            id: v.id || idx + 1,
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
          Array.isArray(rawEquip) && rawEquip.length > 0 ? rawEquip : (currentState.equipments || [])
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
        const importedDelBookings = (Array.isArray(payload.deletedBookingIds) ? payload.deletedBookingIds : []).filter(id => !activeBkIds.has(String(id).trim()));
        const importedDelRecords = (Array.isArray(payload.deletedRecordIds) ? payload.deletedRecordIds : []).filter(id => !activeRecIds.has(String(id).trim()));

        const newState = {
          ...currentState,
          users: importedUsers,
          equipments: importedEquip,
          equipment: importedEquip,
          buildings: importedBuildings,
          technicians: payload.technicians || currentState.technicians || [],
          reporters: payload.reporters || currentState.reporters || [],
          timeSlots: payload.timeSlots || currentState.timeSlots || [],
          dynamicFields: payload.dynamicFields || currentState.dynamicFields || {},
          settings: payload.settings || currentState.settings || {},
          bookings: importedBookings,
          records: importedRecords,
          auditLogs: importedAudit,
          deletedBookingIds: importedDelBookings,
          deletedRecordIds: importedDelRecords,
          deletedBuildingIds: Array.isArray(payload.deletedBuildingIds) ? payload.deletedBuildingIds : [],
          deletedEquipmentIds: Array.isArray(payload.deletedEquipmentIds) ? payload.deletedEquipmentIds : [],
          deletedUserIds: Array.isArray(payload.deletedUserIds) ? payload.deletedUserIds : [],
          techniciansUpdatedAt: payload.techniciansUpdatedAt || new Date().toISOString(),
          reportersUpdatedAt: payload.reportersUpdatedAt || new Date().toISOString()
        };

        this.saveState(newState, true, false, true);
        if (this._lastPersistPromise) await this._lastPersistPromise;

        const poFiles = payload.poFilesDb || payload.poFiles;
        let skippedCloudPo = 0;
        if (poFiles && typeof poFiles === 'object') {
          await LabPoStorage.saveMany(poFiles);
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
          await LabFirebase.syncToCloud(newState, { forceFull: true });
        }

        LabHaptic.success();
        try { localStorage.setItem('carePlusAuditLog', JSON.stringify(importedAudit)); } catch (e) { }

        const warnSuffix = skippedCloudPo > 0 ? ` (${skippedCloudPo} oversized attachment set(s) kept locally only)` : '';
        LabAlert.toast('success', `Imported ${importedBookings.length} bookings & ${importedRecords.length} records${warnSuffix}`);

        if (typeof onSuccess === 'function') {
          await onSuccess(newState);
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

  document.addEventListener('click', (e) => {
    const target = e.target.closest('button, .btn, .ios-btn, .lab-btn, .nav-pill, .app-switch-btn, .demo-chip, .modal-close-btn');
    if (target) {
      LabHaptic.tap();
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
    MAX_PDF_RAW_BYTES: 700 * 1024,
    MAX_DOC_BYTES: 950 * 1024,
    _syncedBookingHashes: new Map(),
    _syncedRecordHashes: new Map(),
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
        for (const r of records) {
          if (!r || r.id == null || r.deleted) continue;
          const idStr = String(r.id).trim();
          if (!idStr) continue;
          liveRecIds.add(idStr);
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

    async syncAttachmentToCloud(recordId, files, silent = false) {
      if (!recordId || !Array.isArray(files) || files.length === 0) return false;
      if (!this.db) {
        const ok = await this.init();
        if (!ok || !this.db) return false;
      }
      try {
        const rid = String(recordId).trim();
        const col = this.db.collection('lab_attachments');
        const processed = [];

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
          const docPayload = {
            recordId: rid,
            fileIndex: processed.length,
            file: clean,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          };
          if (this._byteSize({ recordId: rid, fileIndex: processed.length, file: clean }) > this.MAX_DOC_BYTES) {
            if (!silent) {
              LabAlert.error(
                `"${f.name || 'PDF'}" exceeds the 700 KB cloud limit (encoded > 950 KB). Compress the PDF before uploading.`,
                'File Too Large for Cloud'
              );
            }
            return false;
          }
          processed.push(docPayload);
        }

        const existingSnap = await col.where('recordId', '==', rid).get();
        const ops = [];
        const targetIds = new Set(processed.map((_, idx) => `${rid}__f${idx}`));
        existingSnap.forEach(d => {
          if (!targetIds.has(d.id)) ops.push({ type: 'delete', ref: d.ref });
        });
        ops.push({ type: 'delete', ref: col.doc(rid) });
        processed.forEach((docPayload, idx) => {
          ops.push({ type: 'set', ref: col.doc(`${rid}__f${idx}`), data: docPayload });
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
        const v2Files = [];
        let legacyFiles = null;
        snap.forEach(doc => {
          const d = doc.data();
          if (!d) return;
          if (d.file) v2Files.push({ idx: d.fileIndex || 0, file: d.file });
          else if (Array.isArray(d.files)) legacyFiles = d.files;
        });
        if (v2Files.length > 0) {
          return v2Files.sort((a, b) => a.idx - b.idx).map(x => x.file);
        }
        if (legacyFiles) return legacyFiles;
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
        const grouped = {};
        const legacy = {};
        snapshot.forEach(doc => {
          const d = doc.data();
          if (!d) return;
          const rid = String(d.recordId || doc.id.split('__f')[0]);
          if (d.file) {
            if (!grouped[rid]) grouped[rid] = [];
            grouped[rid].push({ idx: d.fileIndex || 0, file: d.file });
          } else if (Array.isArray(d.files)) {
            legacy[rid] = d.files;
          }
        });
        const res = { ...legacy };
        for (const [rid, items] of Object.entries(grouped)) {
          res[rid] = items.sort((a, b) => a.idx - b.idx).map(x => x.file);
        }
        return res;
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
            mergedB.finishDetails = remCopy.finishDetails;
            if (!mergedB.deleted) mergedB.status = 'Finished';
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
          combinedDeletedIds = Array.from(new Set(
            (current.deletedEquipmentIds || []).concat(Array.isArray(rm.deletedEquipmentIds) ? rm.deletedEquipmentIds : [])
              .map(x => String(x || '').trim()).filter(Boolean)
          ));
          rawRemEquip = Array.isArray(rm.equipments) ? rm.equipments : (Array.isArray(rm.equipment) ? rm.equipment : []);
          const eqMap = new Map();
          (current.equipments || []).forEach(e => {
            if (!e || !e.id || LabStateBridge.isEquipmentDeleted(e, combinedDeletedIds)) return;
            eqMap.set(String(e.id).trim(), { ...e, id: String(e.id).trim() });
          });
          rawRemEquip.forEach(re => {
            if (!re || !re.id || LabStateBridge.isEquipmentDeleted(re, combinedDeletedIds)) return;
            const idStr = String(re.id).trim();
            if (!eqMap.has(idStr)) {
              eqMap.set(idStr, { ...re, id: idStr });
            } else {
              const le = eqMap.get(idStr);
              const lT = this._parseTime(le.updatedAt), rT = this._parseTime(re.updatedAt);
              const localIsNewer = (lT > 0 && lT >= rT) || (inCooldown && this._itemHash(le) !== this._itemHash(re));
              if (lT > rT) cloudNeedsUpdate = true;
              eqMap.set(idStr, localIsNewer ? { ...re, ...le, id: idStr } : { ...le, ...re, id: idStr });
            }
          });
          mergedEquip = LabStateBridge.deduplicateEquipments(Array.from(eqMap.values()))
            .filter(e => !LabStateBridge.isEquipmentDeleted(e, combinedDeletedIds));

          combinedDeletedBuildingIds = Array.from(new Set(
            (current.deletedBuildingIds || []).concat(Array.isArray(rm.deletedBuildingIds) ? rm.deletedBuildingIds : [])
              .map(x => String(x || '').trim()).filter(Boolean)
          ));
          const bldMap = new Map();
          (current.buildings || []).filter(b => b && b.id !== undefined && !combinedDeletedBuildingIds.includes(String(b.id).trim()))
            .forEach(b => bldMap.set(String(b.id), { ...b, name: b.name ? LabStateBridge.normalizeBuildingName(b.name) : b.name }));
          (Array.isArray(rm.buildings) ? rm.buildings : []).filter(b => b && b.id !== undefined && !combinedDeletedBuildingIds.includes(String(b.id).trim()))
            .forEach(rb => {
              const idStr = String(rb.id);
              const normName = LabStateBridge.normalizeBuildingName(rb.name || '');
              if (rb.name && rb.name !== normName) remoteHasOlderBuildings = true;
              if (!bldMap.has(idStr)) bldMap.set(idStr, { ...rb, name: normName });
              else {
                const locB = bldMap.get(idStr);
                if (this._parseTime(rb.updatedAt) > this._parseTime(locB.updatedAt)) bldMap.set(idStr, { ...locB, ...rb, name: normName });
                else if (rb.name !== locB.name) remoteHasOlderBuildings = true;
              }
            });

          combinedDeletedUserIds = Array.from(new Set(
            (current.deletedUserIds || []).concat(Array.isArray(rm.deletedUserIds) ? rm.deletedUserIds : [])
              .map(x => String(x || '').trim()).filter(Boolean)
          ));
          const userMap = new Map();
          const getUserKey = (u) => u.id !== undefined && u.id !== null && String(u.id).trim() ? String(u.id).trim() : String(u.username || '').toLowerCase();
          (current.users || []).forEach(u => {
            if (!u || !u.username || combinedDeletedUserIds.includes(String(u.id || '').trim())) return;
            userMap.set(getUserKey(u), { ...u });
          });
          (Array.isArray(rm.users) ? rm.users : []).forEach(ru => {
            if (!ru || !ru.username || combinedDeletedUserIds.includes(String(ru.id || '').trim())) return;
            const k = getUserKey(ru);
            if (!userMap.has(k)) userMap.set(k, { ...ru });
            else {
              const lu = userMap.get(k);
              const lT = this._parseTime(lu.updatedAt), rT = this._parseTime(ru.updatedAt);
              const localIsNewer = (lT > 0 && lT >= rT) || (inCooldown && this._itemHash(lu) !== this._itemHash(ru));
              if (lT > rT) cloudNeedsUpdate = true;
              userMap.set(k, localIsNewer ? { ...ru, ...lu } : { ...lu, ...ru });
            }
          });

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

          merged = {
            ...current,
            ...rm,
            bookings: bkRes.list,
            deletedBookingIds: combinedDeletedBookingIds,
            records: recRes.list,
            deletedRecordIds: combinedDeletedRecordIds,
            users: userMap.size > 0 ? Array.from(userMap.values()) : (current.users || []),
            deletedUserIds: combinedDeletedUserIds,
            deletedEquipmentIds: combinedDeletedIds,
            equipments: mergedEquip,
            equipment: mergedEquip,
            deletedBuildingIds: combinedDeletedBuildingIds,
            buildings: Array.from(bldMap.values()),
            technicians: mergedTechs,
            techniciansUpdatedAt: mergedTechTs,
            reporters: mergedReps,
            reportersUpdatedAt: mergedRepTs,
            auditLogs: finalAudit
          };
        }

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
          this._cloudCleanTimeout = setTimeout(() => this.syncToCloud(merged), 1500);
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

  document.addEventListener('DOMContentLoaded', () => {
    LabTheme.init();
    LabFullscreen.init();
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
  if (typeof window.escapeHtml !== 'function') {
    window.escapeHtml = (s) => LabSmart.escapeHtml(s);
  }

})(window);

