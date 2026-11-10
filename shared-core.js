/**
 * ============================================================================
 * MPIR Lab Ecosystem - Shared Core Library (shared-core.js)
 * State Bridge, Multimodal Audio/Haptic, Auth, SweetAlert 2.0 & Dark Mode
 * ============================================================================
 */

(function (window) {
    'use strict';

    // --- 0. Global Safe String Escaper ---
    window.escapeHtml = function (str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    };

    // --- 1. Default Clean Dataset (Mitr Phol Lab Seed Data) ---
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
            "บริษัท เกรทเทค ไซเบอร์เนติกส์ จำกัด",
            "บริษัท เน็กซ์ไบโอ (ประเทศไทย) จำกัด",
            "บริษัท อัลฟา ลาวาล (ไทยแลนด์) จำกัด",
            "บริษัท บูชิ (ไทยแลนด์) จำกัด",
            "นายปรีชา ภูวโชติธนากุล",
            "ห้างหุ้นส่วนจำกัด เอ็น.วาย.อาร์",
            "บริษัท เอ็นวิชั่น แล็บซิสเต็ม จำกัด",
            "บริษัท เอส.เอ.(ขอนแก่น) จำกัด",
            "บริษัท เมทเล่อร์-โทเลโด (ประเทศไทย) จำกัด"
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
            { id: "EQ-087", name: "Spray dry (ฺB-290)", building_id: 1770461142946, serial: "SD-ML", custodian: "Kridsana Krisomdee" },
            { id: "EQ-088", name: "Refrigerator, Panasonic", building_id: 1770461142946, serial: "PAN-ML", custodian: "Kridsana Krisomdee" },
            { id: "EQ-089", name: "Rotary evaporator, Eyela", building_id: 1770461142946, serial: "EYE-ML", custodian: "Kridsana Krisomdee" },
            { id: "EQ-090", name: "pH & CD meter", building_id: 6, serial: "PH-CD", custodian: "Admin" }
        ],
        records: [
            { id: 1770458821533, equipment_name: "Pilot Spray Dry", building: "PP2_Production Trial Unit (P16)", type: "calibration", service_date: "2024-07-16", next_service_date: "2026-07-16", maintenance_cost: "8000", technicians: ["บริษัท เกรทเทค ไซเบอร์เนติกส์ จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "", additional_files: ["Demo_Manual_v1.pdf", "Calibration_Cert.pdf"] },
            { id: 1770459393734, equipment_name: "Water Purifier (Arioso UP900))", building: "PP2_Washing room", type: "repair", service_date: "2024-07-24", next_service_date: "2025-08-07", maintenance_cost: "15300", technicians: ["บริษัท เน็กซ์ไบโอ (ประเทศไทย) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770459648390, equipment_name: "Water Purifier (Arioso UP900))", building: "PP2_Washing room", type: "repair", service_date: "2025-08-07", next_service_date: "", maintenance_cost: "29200", technicians: ["บริษัท เน็กซ์ไบโอ (ประเทศไทย) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770459871942, equipment_name: "Water Purifier (Arioso UP900))", building: "PP2_Washing room", type: "repair", service_date: "2025-03-31", next_service_date: "", maintenance_cost: "51100", technicians: ["บริษัท เน็กซ์ไบโอ (ประเทศไทย) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770460540632, equipment_name: "Water Purifier (Arioso UP900))", building: "PP2_Washing room", type: "repair", service_date: "2025-11-17", next_service_date: "", maintenance_cost: "6650", technicians: ["บริษัท เน็กซ์ไบโอ (ประเทศไทย) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770460788184, equipment_name: "Separator (Alfa Laval)", building: "PP2_Production Trial Unit (P16)", type: "calibration", service_date: "2024-06-18", next_service_date: "2026-06-18", maintenance_cost: "93000", technicians: ["บริษัท อัลฟา ลาวาล (ไทยแลนด์) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770461421061, equipment_name: "Spray dry (ฺB-290)", building: "Micro Lab", type: "repair", service_date: "2025-07-09", next_service_date: "", maintenance_cost: "5200", technicians: ["บริษัท บูชิ (ไทยแลนด์) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770461915055, equipment_name: "Refrigerator, Panasonic", building: "Micro Lab", type: "repair", service_date: "2025-04-03", next_service_date: "", maintenance_cost: "3400", technicians: ["นายปรีชา ภูวโชติธนากุล"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770462031456, equipment_name: "3-Door Refrigerator (4C), Natural (no.2)", building: "PP2_Production Trial Unit (P16)", type: "repair", service_date: "2025-03-13", next_service_date: "", maintenance_cost: "9000", technicians: ["นายปรีชา ภูวโชติธนากุล"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770462398376, equipment_name: "Centrifuge Floor Type (Lynx4000))", building: "PP2_General Micro Lab", type: "repair", service_date: "2024-08-07", next_service_date: "", maintenance_cost: "290000", technicians: ["ห้างหุ้นส่วนจำกัด เอ็น.วาย.อาร์"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770462497841, equipment_name: "Centrifuge Floor Type (Lynx4000))", building: "PP2_General Micro Lab", type: "repair", service_date: "2024-08-09", next_service_date: "", maintenance_cost: "349245", technicians: ["บริษัท เอ็นวิชั่น แล็บซิสเต็ม จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770462803655, equipment_name: "Rotary evaporator, Eyela", building: "Micro Lab", type: "repair", service_date: "2024-12-12", next_service_date: "", maintenance_cost: "28000", technicians: ["บริษัท เอส.เอ.(ขอนแก่น) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770462917214, equipment_name: "Rotary evaporator, Eyela", building: "Micro Lab", type: "repair", service_date: "2025-06-19", next_service_date: "", maintenance_cost: "14800", technicians: ["บริษัท เอส.เอ.(ขอนแก่น) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770463587072, equipment_name: "pH & CD meter", building: "PP2_Production Trial Unit (P16)", type: "repair", service_date: "2025-01-31", next_service_date: "", maintenance_cost: "1475", technicians: ["บริษัท เมทเล่อร์-โทเลโด (ประเทศไทย) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770464269413, equipment_name: "Moisture analyzer", building: "PP2_General Micro Lab", type: "calibration", service_date: "2025-10-16", next_service_date: "2026-10-16", maintenance_cost: "14590", technicians: ["บริษัท เมทเล่อร์-โทเลโด (ประเทศไทย) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770464690031, equipment_name: "Pilot Spray Dry", building: "PP2_Production Trial Unit (P16)", type: "calibration", service_date: "2023-07-06", next_service_date: "2024-07-06", maintenance_cost: "16500", technicians: ["บริษัท เกรทเทค ไซเบอร์เนติกส์ จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" },
            { id: 1770465149396, equipment_name: "Separator (Alfa Laval)", building: "PP2_Production Trial Unit (P16)", type: "calibration", service_date: "2023-02-16", next_service_date: "2024-02-16", maintenance_cost: "99278", technicians: ["บริษัท อัลฟา ลาวาล (ไทยแลนด์) จำกัด"], reporter: "Kridsana Krisomdee", calendar_status: "complete", po_file: "" }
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
                details: "ระบบ MPIR Lab Suite เริ่มต้นฐานข้อมูล Seed Data สมบูรณ์"
            },
            {
                id: 1770458821533,
                timestamp: "2024-07-16T10:15:00.000Z",
                user: "Kridsana Krisomdee",
                action: "Add Record",
                details: "บันทึกการ Calibration: Pilot Spray Dry (บ.เกรทเทค ไซเบอร์เนติกส์)"
            },
            {
                id: 1770460788184,
                timestamp: "2024-08-09T14:20:00.000Z",
                user: "Kridsana Krisomdee",
                action: "Add Record",
                details: "บันทึกการ Repair: Centrifuge Floor Type (บ.เอ็นวิชั่น แล็บซิสเต็ม)"
            },
            {
                id: 1770464269413,
                timestamp: "2025-10-16T09:00:00.000Z",
                user: "Kridsana Krisomdee",
                action: "Add Record",
                details: "บันทึกการ Calibration: Moisture analyzer (บ.เมทเล่อร์-โทเลโด)"
            }
        ]
    };

    // --- 1.5 High-Ratio Document & PDF Compressor (LabCompressor) ---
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
            const chunkSize = 8192; // Safe chunk size across all JS engines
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

            // High-speed stream decompression directly into Blob (no base64 string overhead)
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

    // --- 2. IndexedDB PO Attachments Storage (LabPoStorage) ---
    const LabPoStorage = {
        IDB_NAME: 'CarePlusStorage',
        IDB_STORE: 'poFiles',

        open() {
            return new Promise((resolve) => {
                if (typeof indexedDB === 'undefined') { resolve(null); return; }
                const req = indexedDB.open(this.IDB_NAME, 1);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains(this.IDB_STORE)) {
                        db.createObjectStore(this.IDB_STORE);
                    }
                };
                req.onsuccess = (e) => resolve(e.target.result);
                req.onerror = (e) => {
                    console.warn("LabPoStorage open error:", e);
                    resolve(null);
                };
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
                            const val = cursor.value;
                            res[String(cursor.key)] = val;
                            if (!isNaN(Number(cursor.key))) {
                                res[Number(cursor.key)] = val;
                            }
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

        async save(id, files) {
            if (!id || !files) return;
            const db = await this.open();
            if (!db) return;
            try {
                const tx = db.transaction(this.IDB_STORE, 'readwrite');
                const store = tx.objectStore(this.IDB_STORE);
                store.put(files, String(id));
            } catch (e) {
                console.warn('LabPoStorage.save error:', e);
            }
        },

        async saveMany(dict) {
            if (!dict || typeof dict !== 'object') return;
            const db = await this.open();
            if (!db) return;
            try {
                const tx = db.transaction(this.IDB_STORE, 'readwrite');
                const store = tx.objectStore(this.IDB_STORE);
                for (const [k, v] of Object.entries(dict)) {
                    store.put(v, String(k));
                }
            } catch (e) {
                console.warn('LabPoStorage.saveMany error:', e);
            }
        },

        async delete(id) {
            const db = await this.open();
            if (!db) return;
            try {
                const tx = db.transaction(this.IDB_STORE, 'readwrite');
                const store = tx.objectStore(this.IDB_STORE);
                store.delete(String(id));
                if (!isNaN(Number(id))) {
                    store.delete(Number(id));
                }
            } catch (e) {
                console.warn('LabPoStorage.delete error:', e);
            }
        },

        async deleteKeys(keys) {
            if (!Array.isArray(keys) || keys.length === 0) return;
            const db = await this.open();
            if (!db) return;
            try {
                const tx = db.transaction(this.IDB_STORE, 'readwrite');
                const store = tx.objectStore(this.IDB_STORE);
                keys.forEach(k => {
                    store.delete(k);
                    if (!isNaN(Number(k))) store.delete(Number(k));
                    store.delete(String(k));
                });
            } catch (e) {
                console.warn('LabPoStorage.deleteKeys error:', e);
            }
        }
    };

    // --- 3. Centralized State Bridge (LabStateBridge) ---
    const STORAGE_KEY = 'NoteLabState_Merged';

    const LabStateBridge = {
        getSeedData() {
            return JSON.parse(JSON.stringify(SEED_DATA));
        },

        normalizeBuildingName(name) {
            if (!name || typeof name !== 'string') return '';
            const trimmed = name.trim();
            if (!trimmed) return '';

            // Exceptions: Micro Lab and Micro Analytical Lab must NEVER have PP2_ prefix
            // Strip any prefix like PP2_, PP2-, PP2 to test canonical name
            const stripped = trimmed.replace(/^PP2[_\s-]+/i, '').trim();
            const lowerStripped = stripped.toLowerCase();

            if (lowerStripped === 'micro lab') {
                return 'Micro Lab';
            }
            if (lowerStripped === 'micro analytical lab') {
                return 'Micro Analytical Lab';
            }

            // All other locations must have PP2_ prefix
            if (trimmed.startsWith('PP2_')) {
                return trimmed;
            }
            if (/^PP2[_\s-]/i.test(trimmed)) {
                return 'PP2_' + stripped;
            }
            return 'PP2_' + trimmed;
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

                // Compare numeric IDs: EQ-005 vs 5 vs EQ-5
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
                    if (rawName && (!existing.name || existing.name.length < rawName.length)) {
                        existing.name = rawName;
                    }
                    if ((!existing.building_id || existing.building_id === 1) && item.building_id) {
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
                        building_id: item.building_id || item.location_id || 5,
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

        normalizeBuildingName(name) {
            if (!name || typeof name !== 'string') return '';
            const trimmed = name.trim();
            const lower = trimmed.toLowerCase();

            // Explicit exceptions: Micro Lab and Micro Analytical Lab (case-insensitive)
            if (lower === 'micro lab' || lower === 'pp2_micro lab') {
                return 'Micro Lab';
            }
            if (lower === 'micro analytical lab' || lower === 'pp2_micro analytical lab') {
                return 'Micro Analytical Lab';
            }

            // Legacy rename for Production Trial Unit
            if (trimmed === 'Production Trial Unit' || trimmed === 'Production Trial Unit (P16)') {
                return 'PP2_Production Trial Unit (P16)';
            }

            // Already prefixed with PP2_ (case-insensitive check, normalize to PP2_)
            if (/^PP2_/i.test(trimmed)) {
                return 'PP2_' + trimmed.replace(/^PP2_/i, '').trim();
            }

            // All other locations must have PP2_ prefix
            return 'PP2_' + trimmed;
        },

        trackDeletedBuildingId(id) {
            if (!id) return;
            const strId = String(id).trim();
            try {
                const current = this.getStateInternal();
                if (!Array.isArray(current.deletedBuildingIds)) {
                    current.deletedBuildingIds = [];
                }
                if (!current.deletedBuildingIds.includes(strId)) {
                    current.deletedBuildingIds.push(strId);
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
                }
            } catch (e) { }
        },

        _cachedRaw: null,
        _cachedState: null,

        getState() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (raw && raw === this._cachedRaw && this._cachedState) {
                    return this._cachedState;
                }
                let state = raw ? JSON.parse(raw) : null;

                if (!state || typeof state !== 'object') {
                    state = JSON.parse(JSON.stringify(SEED_DATA));
                    this.saveState(state, true); // skipCloud = true: prevent blank client from overwriting cloud
                    return state;
                }

                // Harmonize & fill missing arrays without clobbering
                let modified = false;

                // Clean deletedEquipmentIds: purge any equipment names accidentally saved as deleted IDs
                if (Array.isArray(state.deletedEquipmentIds)) {
                    const unblockNames = ['vacuum packager', 'packing machine', 'eq-016', 'eq-017', '16', '17'];
                    const cleanedDeletedIds = state.deletedEquipmentIds.filter(id => {
                        if (!id) return false;
                        const sId = String(id).trim().toLowerCase();
                        if (unblockNames.includes(sId)) return false;
                        return !SEED_DATA.equipments.some(se => (se.name || '').trim().toLowerCase() === sId);
                    });
                    if (cleanedDeletedIds.length !== state.deletedEquipmentIds.length) {
                        state.deletedEquipmentIds = cleanedDeletedIds;
                        modified = true;
                    }
                }

                if (!Array.isArray(state.users) || state.users.length === 0) {
                    state.users = JSON.parse(JSON.stringify(SEED_DATA.users));
                    modified = true;
                } else {
                    state.users.forEach(u => { if (u && u.activeSession) { delete u.activeSession; modified = true; } });
                }
                // Filter and normalize buildings
                const deletedBuildingIds = Array.isArray(state.deletedBuildingIds) ? state.deletedBuildingIds.map(x => String(x).trim()) : [];
                if (!Array.isArray(state.buildings) || state.buildings.length === 0) {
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

                    // Universal migration to PP2_ (except Micro Lab and Micro Analytical Lab)
                    state.buildings.forEach(b => {
                        if (!b || !b.name) return;
                        const oldName = b.name;
                        const newName = this.normalizeBuildingName(oldName);
                        if (newName !== oldName) {
                            b.name = newName;
                            modified = true;

                            // Cascade rename to records
                            if (Array.isArray(state.records)) {
                                state.records.forEach(r => {
                                    if (r && (r.building === oldName || (oldName && r.building && r.building.toLowerCase() === oldName.toLowerCase()))) {
                                        r.building = newName;
                                        modified = true;
                                    }
                                });
                            }

                            // Cascade rename to equipments / equipment
                            if (Array.isArray(state.equipments)) {
                                state.equipments.forEach(e => {
                                    if (e && (String(e.building_id) === String(b.id) || e.location === oldName || e.building === oldName)) {
                                        e.location = newName;
                                        if (e.building) e.building = newName;
                                        modified = true;
                                    }
                                });
                            }
                            if (Array.isArray(state.equipment)) {
                                state.equipment.forEach(e => {
                                    if (e && (String(e.building_id) === String(b.id) || e.location === oldName || e.building === oldName)) {
                                        e.location = newName;
                                        if (e.building) e.building = newName;
                                        modified = true;
                                    }
                                });
                            }
                        }
                    });
                }

                // Also normalize building names in existing records (except Micro Lab & Micro Analytical Lab)
                if (Array.isArray(state.records)) {
                    state.records.forEach(r => {
                        if (r && r.building) {
                            const normBld = this.normalizeBuildingName(r.building);
                            if (normBld !== r.building) {
                                r.building = normBld;
                                modified = true;
                            }
                        }
                    });
                }
                // Handle equipment / equipments synonym & deduplicate
                let eqList = state.equipments || state.equipment;
                if (!Array.isArray(eqList) || eqList.length === 0) {
                    eqList = JSON.parse(JSON.stringify(SEED_DATA.equipments));
                    modified = true;
                }

                const origCount = eqList.length;
                eqList = this.deduplicateEquipments(eqList);

                // Purge any equipment in eqList that matches deletedEquipmentIds
                if (Array.isArray(state.deletedEquipmentIds) && state.deletedEquipmentIds.length > 0) {
                    const beforeLen = eqList.length;
                    eqList = eqList.filter(e => !this.isEquipmentDeleted(e, state.deletedEquipmentIds));
                    if (eqList.length !== beforeLen) {
                        modified = true;
                    }
                }

                // Ensure Vacuum packager & Packing machine are always present in Production Trial Unit (P16)
                const vpExists = eqList.some(e => (e.name || '').toLowerCase().includes('vacuum packager') || String(e.id).toLowerCase() === 'eq-016');
                if (!vpExists) {
                    const seedVP = SEED_DATA.equipments.find(e => e.id === 'EQ-016');
                    if (seedVP) { eqList.push(JSON.parse(JSON.stringify(seedVP))); modified = true; }
                }
                const pmExists = eqList.some(e => (e.name || '').toLowerCase().includes('packing machine') || String(e.id).toLowerCase() === 'eq-017');
                if (!pmExists) {
                    const seedPM = SEED_DATA.equipments.find(e => e.id === 'EQ-017');
                    if (seedPM) { eqList.push(JSON.parse(JSON.stringify(seedPM))); modified = true; }
                }

                // Standardize equipment items (ensure String ID to prevent startsWith crash)
                eqList.forEach((e, idx) => {
                    if (!e || typeof e !== 'object') return;
                    if (!e.id) e.id = 'EQ-' + String(idx + 1).padStart(3, '0');
                    else e.id = String(e.id);
                    if (!e.model) e.model = '-';
                    if (!e.serial) e.serial = 'N/A';
                    if (!e.custodian) e.custodian = 'Admin';
                });
                state.equipments = eqList;
                state.equipment = eqList; // keep synonym in sync

                if (!Array.isArray(state.records) || state.records.length === 0) {
                    state.records = JSON.parse(JSON.stringify(SEED_DATA.records || []));
                    modified = true;
                }
                if (!Array.isArray(state.technicians) || state.technicians.length === 0) {
                    state.technicians = JSON.parse(JSON.stringify(SEED_DATA.technicians));
                    modified = true;
                }
                if (!Array.isArray(state.reporters) || state.reporters.length === 0) {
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

                // Recover any historically deleted equipments recorded in auditLogs
                if (Array.isArray(state.auditLogs) && state.auditLogs.length > 0) {
                    if (!Array.isArray(state.deletedEquipmentIds)) state.deletedEquipmentIds = [];
                    let addedFromAudit = false;
                    state.auditLogs.forEach(log => {
                        if (log && typeof log === 'object' && (log.action === 'Delete Equipment' || log.action === 'ลบเครื่องมือ') && log.details) {
                            const rawDetails = String(log.details);
                            const match = rawDetails.match(/ลบเครื่องมือ\s*["']?([^"']+)["']?/i);
                            const rawTarget = match ? match[1].trim() : rawDetails.replace(/^Delete Equipment\s*[:\-]?\s*/i, '').trim();
                            if (rawTarget) {
                                // If the equipment is actively present in eqList, or is Vacuum packager / Packing machine, never re-delete it!
                                const isCurrentlyActive = (eqList || []).some(e =>
                                    String(e.id || '').toLowerCase() === rawTarget.toLowerCase() ||
                                    String(e.name || '').toLowerCase() === rawTarget.toLowerCase()
                                );
                                const lowerRaw = rawTarget.toLowerCase();
                                if (isCurrentlyActive || lowerRaw.includes('vacuum') || lowerRaw.includes('packing')) {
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
                // Purge any bookings marked in deletedBookingIds & deduplicate by id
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

                // Purge any records marked in deletedRecordIds & deduplicate by id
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

                // Harmonize booking equipment identifiers (both eqId and equipmentId) and resolve equipmentName & location
                state.bookings.forEach(b => {
                    if (!b || typeof b !== 'object') return;
                    if (b.id !== undefined && b.id !== null) b.id = String(b.id);
                    let resolvedEqId = b.eqId || b.equipmentId;
                    const targetId = String(resolvedEqId || '').trim();
                    let match = null;

                    // 1. Direct ID match or numeric match against existing equipment list
                    if (targetId) {
                        match = eqList.find(e => String(e.id).trim() === targetId);
                        if (!match) {
                            const numOnly = targetId.replace(/\D/g, '');
                            if (numOnly) {
                                match = eqList.find(e => String(e.id).replace(/\D/g, '') === numOnly);
                            }
                        }
                    }

                    // 2. Name match against existing equipment list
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

                    // 3. Fallback to SEED_DATA.equipments if missing from eqList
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
                        if (match && !eqList.some(e => String(e.id) === String(match.id))) {
                            eqList.push(JSON.parse(JSON.stringify(match)));
                            state.equipments = eqList;
                            state.equipment = eqList;
                            modified = true;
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
                    try {
                        const serialized = JSON.stringify(state);
                        localStorage.setItem(STORAGE_KEY, serialized);
                        this._cachedRaw = serialized;
                    } catch (e) { }
                } else {
                    this._cachedRaw = raw;
                }
                this._cachedState = state;

                return state;
            } catch (err) {
                console.error("LabStateBridge.getState error, restoring seed:", err);
                const fresh = JSON.parse(JSON.stringify(SEED_DATA));
                try {
                    const serialized = JSON.stringify(fresh);
                    localStorage.setItem(STORAGE_KEY, serialized);
                    this._cachedRaw = serialized;
                    this._cachedState = fresh;
                } catch (e) { }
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
        saveState(partialOrFull, skipCloud = false, isRemote = false) {
            if (this._isSaving) {
                return this.getStateInternal();
            }
            this._isSaving = true;
            try {
                const current = this.getStateInternal();
                const merged = Object.assign({}, current, partialOrFull);

                // Combine deletedEquipmentIds from current and partialOrFull so deleted IDs never get lost
                let combinedDeleted = Array.from(new Set(
                    (Array.isArray(current.deletedEquipmentIds) ? current.deletedEquipmentIds : [])
                        .concat(Array.isArray(partialOrFull.deletedEquipmentIds) ? partialOrFull.deletedEquipmentIds : [])
                        .map(x => String(x || '').trim())
                        .filter(Boolean)
                ));

                // Combine deletedBookingIds from current, partialOrFull, and any booking with deleted=true
                const bookingDelFromItems = (Array.isArray(merged.bookings) ? merged.bookings : [])
                    .filter(b => b && (b.deleted || b.status === 'Deleted'))
                    .map(b => String(b.id || '').trim())
                    .filter(Boolean);
                let combinedDeletedBookings = Array.from(new Set(
                    (Array.isArray(current.deletedBookingIds) ? current.deletedBookingIds : [])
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
                    (Array.isArray(current.deletedRecordIds) ? current.deletedRecordIds : [])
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

                // Combine deletedBuildingIds so deleted locations never get lost or resurrected
                let combinedDeletedBuildings = Array.from(new Set(
                    (Array.isArray(current.deletedBuildingIds) ? current.deletedBuildingIds : [])
                        .concat(Array.isArray(partialOrFull.deletedBuildingIds) ? partialOrFull.deletedBuildingIds : [])
                        .map(x => String(x || '').trim())
                        .filter(Boolean)
                ));

                let targetBuildings = partialOrFull.buildings || merged.buildings;
                if (Array.isArray(targetBuildings)) {
                    // Un-delete any building actively being saved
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
                        if (copyB.name) {
                            copyB.name = this.normalizeBuildingName(copyB.name);
                        }
                        cleanBuildings.push(copyB);
                    });
                    merged.buildings = cleanBuildings;
                } else {
                    merged.deletedBuildingIds = combinedDeletedBuildings;
                    if (Array.isArray(merged.buildings)) {
                        merged.buildings = merged.buildings.filter(b => b && !combinedDeletedBuildings.includes(String(b.id).trim()));
                    }
                }

                // Ensure equipment synonym stays bidirectional, deduplicated, and free of deleted items
                let targetEquip = partialOrFull.equipments || partialOrFull.equipment || merged.equipments || merged.equipment;
                if (Array.isArray(targetEquip)) {
                    // Un-delete any equipment actively being saved in targetEquip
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

                // Never store massive blobs into localStorage
                delete merged.poFilesDb;

                const serializedMerged = JSON.stringify(merged);
                localStorage.setItem(STORAGE_KEY, serializedMerged);
                this._cachedRaw = serializedMerged;
                this._cachedState = merged;

                // Dispatch local event for same-window / iframe listeners (only when not remote sync)
                if (!isRemote) {
                    try {
                        window.dispatchEvent(new CustomEvent('labStateChange', { detail: merged }));
                    } catch (e) { }
                }

                // Broadcast across tabs/windows immediately
                if (typeof BroadcastChannel !== 'undefined') {
                    try {
                        if (!this._bc) this._bc = new BroadcastChannel('lab_state_sync');
                        this._bc.postMessage({ type: 'state_updated' });
                    } catch (e) { }
                }

                // Auto-sync to Firebase Cloud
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
            return this.saveState(remoteData, true, true); // skipCloud = true, isRemote = true
        },

        getStateInternal() {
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

        // --- Unified Backup: Exports complete state from both Lab Book+ and Lab Care+ ---
        async exportCombinedBackup() {
            try {
                const state = this.getState();
                let poFilesDb = await LabPoStorage.getAll();

                // Ensure all attachments in poFilesDb are in maximum compressed format
                if (poFilesDb && typeof poFilesDb === 'object') {
                    for (const [rid, fList] of Object.entries(poFilesDb)) {
                        if (Array.isArray(fList)) {
                            for (let i = 0; i < fList.length; i++) {
                                const f = fList[i];
                                if (f && f.data && !f.compressed) {
                                    const comp = await LabCompressor.compressDataUrl(f.data, f.name);
                                    fList[i] = {
                                        name: f.name,
                                        compressed: comp.compressed,
                                        format: comp.format,
                                        mimeType: comp.mimeType,
                                        origSize: comp.origSize,
                                        compSize: comp.compSize,
                                        ratio: comp.ratio,
                                        data: comp.data
                                    };
                                }
                            }
                        }
                    }
                }

                // Also merge any bookings, records, master data, or attachments stored in Cloud Firebase
                if (window.LabFirebase && LabFirebase.isConfigured()) {
                    try {
                        const cloudState = await LabFirebase.fetchStateFromCloud();
                        if (cloudState) {
                            if (Array.isArray(cloudState.bookings) && cloudState.bookings.length > 0) {
                                const curBookings = state.bookings || [];
                                const existingIds = new Set(curBookings.map(b => b.id));
                                cloudState.bookings.forEach(cb => {
                                    if (!existingIds.has(cb.id)) {
                                        curBookings.push(cb);
                                    }
                                });
                                state.bookings = curBookings;
                            }
                            if (Array.isArray(cloudState.records) && cloudState.records.length > 0) {
                                const curRecords = state.records || [];
                                const existingRecIds = new Set(curRecords.map(r => r.id));
                                cloudState.records.forEach(cr => {
                                    if (!existingRecIds.has(cr.id)) {
                                        curRecords.push(cr);
                                    }
                                });
                                state.records = curRecords;
                            }
                            const cloudEquip = Array.isArray(cloudState.equipments) ? cloudState.equipments : (Array.isArray(cloudState.equipment) ? cloudState.equipment : null);
                            if (cloudEquip && cloudEquip.length > 0) {
                                const curEq = state.equipments || state.equipment || [];
                                state.equipments = this.deduplicateEquipments([...curEq, ...cloudEquip]);
                                state.equipment = state.equipments;
                            }
                            if (Array.isArray(cloudState.auditLogs) && cloudState.auditLogs.length > 0) {
                                const curAud = state.auditLogs || [];
                                const audMap = new Map();
                                curAud.forEach(a => { if (a && a.id) audMap.set(String(a.id), a); });
                                cloudState.auditLogs.forEach(a => { if (a && a.id) audMap.set(String(a.id), a); });
                                state.auditLogs = Array.from(audMap.values()).sort((x, y) => new Date(y.timestamp) - new Date(x.timestamp));
                            }
                        }
                        const cloudAttachments = await LabFirebase.fetchAllAttachmentsFromCloud();
                        poFilesDb = { ...cloudAttachments, ...poFilesDb };
                    } catch (e) {
                        console.warn("[LabStateBridge] Remote state merge notice:", e);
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

                const backupPayload = {
                    metadata: {
                        system: "Lab Book+ & Lab Care+ Unified Enterprise",
                        version: "2.1-unified",
                        exportedAt: new Date().toISOString(),
                        exportedBy: currentUser ? currentUser.username : 'admin',
                        totalBookings: (state.bookings || []).length,
                        totalRecords: (state.records || []).length,
                        totalEquipments: exportEquipments.length,
                        attachmentsCompressed: true
                    },
                    // Master Data
                    users: state.users || [],
                    buildings: state.buildings || [],
                    equipments: exportEquipments,
                    equipment: exportEquipments,
                    technicians: state.technicians || [],
                    reporters: state.reporters || [],
                    timeSlots: state.timeSlots || [],
                    dynamicFields: state.dynamicFields || {},
                    settings: state.settings || {},
                    // User Transactions
                    bookings: state.bookings || [],
                    records: state.records || [],
                    // Care+ Audit Log (saved under both keys for maximum compatibility)
                    carePlusAuditLog: auditData,
                    auditLogs: auditData,
                    // Compressed Attachments from IndexedDB & Cloud (saved under both keys)
                    poFilesDb: poFilesDb || {},
                    poFiles: poFilesDb || {}
                };

                const jsonStr = JSON.stringify(backupPayload, null, 2);
                const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                const dateTag = new Date().toISOString().split('T')[0];
                a.href = url;
                a.download = `LabSuite_Unified_Backup_${dateTag}.json`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                setTimeout(() => URL.revokeObjectURL(url), 2000);
                LabAlert.toast('success', 'สำรองข้อมูลรวมทั้ง 2 ระบบ (พร้อมบีบอัดไฟล์แนบ) เรียบร้อยแล้ว');
                return true;
            } catch (err) {
                console.error("exportCombinedBackup error:", err);
                LabAlert.error('เกิดข้อผิดพลาดในการสร้างไฟล์สำรองข้อมูล', 'Backup Failed');
                return false;
            }
        },

        // --- Unified Restore: Imports data from unified JSON or legacy backups ---
        async importCombinedBackup(fileOrJson, onSuccess) {
            try {
                let payload = null;
                if (typeof fileOrJson === 'string') {
                    payload = JSON.parse(fileOrJson);
                } else if (fileOrJson instanceof File) {
                    const text = await fileOrJson.text();
                    payload = JSON.parse(text);
                } else if (typeof fileOrJson === 'object' && fileOrJson !== null) {
                    payload = fileOrJson;
                } else {
                    throw new Error("รูปแบบไฟล์ไม่ถูกต้อง");
                }

                const hasUsers = payload.users && (Array.isArray(payload.users) || typeof payload.users === 'object');
                const hasEquip = payload.equipments || payload.equipment;
                const hasRecords = Array.isArray(payload.records);
                const hasBookings = Array.isArray(payload.bookings);

                if (!hasUsers && !hasEquip && !hasRecords && !hasBookings) {
                    throw new Error("โครงสร้างไฟล์ JSON ไม่ใช่ข้อมูลของระบบ Lab Suite");
                }

                const currentState = this.getState();

                // 1. Normalize Users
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

                // 2. Normalize Equipments & Deduplicate
                let rawImportedEquip = payload.equipments || payload.equipment || [];
                let importedEquip = [];
                if (Array.isArray(rawImportedEquip) && rawImportedEquip.length > 0) {
                    importedEquip = rawImportedEquip;
                } else if (Array.isArray(currentState.equipments) && currentState.equipments.length > 0) {
                    importedEquip = currentState.equipments;
                } else if (Array.isArray(currentState.equipment) && currentState.equipment.length > 0) {
                    importedEquip = currentState.equipment;
                }
                importedEquip = this.deduplicateEquipments(importedEquip);

                // 3. Buildings, Techs, Reporters
                let rawImportedBuildings = payload.buildings || currentState.buildings || [];
                let importedBuildings = [];
                if (Array.isArray(rawImportedBuildings)) {
                    importedBuildings = rawImportedBuildings.map(b => {
                        if (!b) return b;
                        const copy = Object.assign({}, b);
                        if (copy.name) copy.name = this.normalizeBuildingName(copy.name);
                        return copy;
                    });
                }
                const importedTechs = payload.technicians || currentState.technicians || [];
                const importedReps = payload.reporters || currentState.reporters || [];
                const importedTimeSlots = payload.timeSlots || currentState.timeSlots || [];
                const importedDynFields = payload.dynamicFields || currentState.dynamicFields || {};

                // 4. User Transactions: Bookings & Records (Careful merge so neither system's data is wiped)
                let importedBookings = [];
                if (Array.isArray(payload.bookings) && payload.bookings.length > 0) {
                    importedBookings = payload.bookings;
                } else if (Array.isArray(currentState.bookings) && currentState.bookings.length > 0) {
                    importedBookings = currentState.bookings;
                }

                let importedRecords = [];
                if (Array.isArray(payload.records) && payload.records.length > 0) {
                    importedRecords = payload.records;
                } else if (Array.isArray(currentState.records) && currentState.records.length > 0) {
                    importedRecords = currentState.records;
                }

                // 4.5 Audit Log
                const importedAudit = Array.isArray(payload.auditLogs) && payload.auditLogs.length > 0
                    ? payload.auditLogs
                    : (Array.isArray(payload.carePlusAuditLog) ? payload.carePlusAuditLog : (currentState.auditLogs || []));

                // 5. Build merged state
                const newState = {
                    ...currentState,
                    users: importedUsers,
                    equipments: importedEquip,
                    equipment: importedEquip,
                    buildings: importedBuildings,
                    technicians: importedTechs,
                    reporters: importedReps,
                    timeSlots: importedTimeSlots,
                    dynamicFields: importedDynFields,
                    bookings: importedBookings,
                    records: importedRecords,
                    auditLogs: importedAudit
                };

                // Save to central localStorage
                this.saveState(newState);

                // 6. Restore PO Files to IndexedDB if present
                const poFiles = payload.poFilesDb || payload.poFiles;
                if (poFiles && typeof poFiles === 'object') {
                    await LabPoStorage.saveMany(poFiles);

                    // Also sync restored attachments to Cloud Firebase if active
                    if (window.LabFirebase && LabFirebase.isConfigured()) {
                        for (const [rid, fList] of Object.entries(poFiles)) {
                            if (Array.isArray(fList) && fList.length > 0) {
                                await LabFirebase.syncAttachmentToCloud(rid, fList);
                            }
                        }
                    }
                }

                // Sync to Cloud if Firebase is active
                if (window.LabFirebase && LabFirebase.isConfigured()) {
                    LabFirebase.syncToCloud(newState);
                }

                LabHaptic.success();

                // Restore Care+ Audit Log if present in backup
                if (Array.isArray(importedAudit) && importedAudit.length > 0) {
                    localStorage.setItem('carePlusAuditLog', JSON.stringify(importedAudit));
                }

                LabAlert.toast('success', `นำเข้าข้อมูลเรียบร้อยแล้ว (การจอง: ${importedBookings.length} รายการ, การซ่อม: ${importedRecords.length} รายการ)`);

                if (typeof onSuccess === 'function') {
                    onSuccess(newState);
                } else {
                    setTimeout(() => location.reload(), 800);
                }
                return true;
            } catch (err) {
                console.error("importCombinedBackup error:", err);
                LabAlert.error(`เกิดข้อผิดพลาด: ${err.message || 'โครงสร้างไฟล์ไม่ถูกต้อง'}`, 'นำเข้าข้อมูลไม่สำเร็จ');
                return false;
            }
        },

        // --- Calculate Cutoff Date Helper ---
        getCutoffDate(period) {
            const now = Date.now();
            switch (period) {
                case '1_month': return new Date(now - 30 * 24 * 60 * 60 * 1000);
                case '3_months': return new Date(now - 90 * 24 * 60 * 60 * 1000);
                case '6_months': return new Date(now - 180 * 24 * 60 * 60 * 1000);
                case '1_year': return new Date(now - 365 * 24 * 60 * 60 * 1000);
                case '2_years': return new Date(now - 730 * 24 * 60 * 60 * 1000);
                case 'all_user_records': return new Date(now + 100 * 365 * 24 * 60 * 60 * 1000);
                default: return null;
            }
        },

        // --- Preview Purge Counts before Action ---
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
                    const dateStr = b.end || b.start || b.date;
                    const bDate = dateStr ? new Date(dateStr) : null;
                    if (bDate && !isNaN(bDate.getTime()) && bDate < cutoff) bookingsToPurge++;
                });

                (state.records || []).forEach(r => {
                    const rDateStr = r.service_date || r.next_service_date;
                    const rDate = rDateStr ? new Date(rDateStr) : null;
                    if (rDate && !isNaN(rDate.getTime()) && rDate < cutoff) recordsToPurge++;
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

        // --- Admin Data Retention Purge: Cleans old user transactions to free Firebase Spark quota ---
        async purgeUserTransactions(period, adminUser) {
            if (!adminUser || adminUser.role !== 'admin') {
                throw new Error("สิทธิ์ไม่ถูกต้อง: เฉพาะผู้ดูแลระบบ (Admin) เท่านั้นที่สามารถล้างข้อมูลได้");
            }

            const cutoff = this.getCutoffDate(period);
            if (!cutoff) throw new Error("กรุณาเลือกช่วงเวลาการลบที่ถูกต้อง");

            const state = this.getState();
            const originalBookings = (state.bookings || []).length;
            const originalRecords = (state.records || []).length;

            let keptBookings = [];
            let purgedBookingsCount = 0;

            if (period === 'all_user_records') {
                keptBookings = [];
                purgedBookingsCount = originalBookings;
            } else {
                (state.bookings || []).forEach(b => {
                    const dateStr = b.end || b.start || b.date;
                    const bDate = dateStr ? new Date(dateStr) : null;
                    if (bDate && !isNaN(bDate.getTime()) && bDate < cutoff) {
                        purgedBookingsCount++;
                    } else {
                        keptBookings.push(b);
                    }
                });
            }

            let keptRecords = [];
            let purgedRecordIds = [];

            if (period === 'all_user_records') {
                purgedRecordIds = (state.records || []).map(r => r.id);
                keptRecords = [];
            } else {
                (state.records || []).forEach(r => {
                    const rDateStr = r.service_date || r.next_service_date;
                    const rDate = rDateStr ? new Date(rDateStr) : null;
                    if (rDate && !isNaN(rDate.getTime()) && rDate < cutoff) {
                        purgedRecordIds.push(r.id);
                    } else {
                        keptRecords.push(r);
                    }
                });
            }

            const purgedRecordsCount = purgedRecordIds.length;

            // Strict master data protection: ONLY mutate bookings & records!
            state.bookings = keptBookings;
            state.records = keptRecords;

            // Save state
            this.saveState(state);

            // Purge associated PO files in IndexedDB to reclaim disk/quota
            if (purgedRecordIds.length > 0) {
                await LabPoStorage.deleteKeys(purgedRecordIds);
            }

            // Sync to Firebase if active, and purge corresponding cloud attachments in lab_attachments
            if (window.LabFirebase && LabFirebase.isConfigured()) {
                await LabFirebase.syncToCloud(state);
                if (purgedRecordIds.length > 0) {
                    for (const rid of purgedRecordIds) {
                        try {
                            await LabFirebase.deleteAttachmentFromCloud(rid);
                        } catch (e) {
                            console.warn(`[LabStateBridge] deleteAttachmentFromCloud notice for record ${rid}:`, e);
                        }
                    }
                }
            }

            return {
                purgedBookings: purgedBookingsCount,
                purgedRecords: purgedRecordsCount,
                remainingBookings: keptBookings.length,
                remainingRecords: keptRecords.length,
                purgedPoCount: purgedRecordIds.length,
                purgedAuditLogs: (() => {
                    try {
                        const auditKey = 'carePlusAuditLog';
                        const logs = JSON.parse(localStorage.getItem(auditKey) || '[]');
                        if (period === 'all_user_records') {
                            localStorage.setItem(auditKey, '[]');
                            return logs.length;
                        }
                        const kept = logs.filter(l => {
                            const d = l.timestamp ? new Date(l.timestamp) : null;
                            return d && !isNaN(d.getTime()) && d >= cutoff;
                        });
                        localStorage.setItem(auditKey, JSON.stringify(kept));
                        return logs.length - kept.length;
                    } catch { return 0; }
                })()
            };
        }
    };

    // --- 3. Authentication & SSO Simulation (LabAuth) ---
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

            // Intelligent matching: exact username, prefix before @, or exact email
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
                return { success: false, message: 'กรุณาเข้าสู่ระบบก่อนเปลี่ยนรหัสผ่าน' };
            }
            if (!oldPassword || !newPassword) {
                return { success: false, message: 'กรุณากรอกรหัสผ่านเดิมและรหัสผ่านใหม่' };
            }
            if (String(currentUser.password) !== String(oldPassword).trim()) {
                return { success: false, message: 'รหัสผ่านเดิมไม่ถูกต้อง' };
            }
            const cleanNew = String(newPassword).trim();
            if (cleanNew.length < 4) {
                return { success: false, message: 'รหัสผ่านใหม่ต้องมีความยาวอย่างน้อย 4 ตัวอักษร' };
            }
            if (String(oldPassword).trim() === cleanNew) {
                return { success: false, message: 'รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม' };
            }

            const state = LabStateBridge.getState();
            const uIdx = (state.users || []).findIndex(u =>
                String(u.id) === String(currentUser.id) ||
                u.username.toLowerCase() === currentUser.username.toLowerCase()
            );

            if (uIdx === -1) {
                return { success: false, message: 'ไม่พบข้อมูลผู้ใช้ในระบบ' };
            }

            state.users[uIdx].password = cleanNew;
            state.users[uIdx].updatedAt = new Date().toISOString();
            LabStateBridge.saveState(state);

            // Update current memory user reference if needed
            currentUser.password = cleanNew;

            return { success: true, message: 'เปลี่ยนรหัสผ่านสำเร็จเรียบร้อย' };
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

    // Immediate check on script load
    try {
        const _s = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
        if (_s && typeof document !== 'undefined' && document.documentElement) {
            document.documentElement.classList.add('has-active-session');
        }
    } catch (e) { }

    // --- 4. Web Audio Synthesizer (Disabled & Sound Removed) ---
    const LabAudio = {
        isMuted() { return true; },
        initCtx() { return null; },
        toggleMute() { return true; },
        updateUI() { },
        playTone() { },
        playSuccess() { },
        playClick() { },
        playError() { },
        playWarning() { }
    };

    // --- 5. Mobile Haptic Engine ---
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

    // --- 6. Theme Controller (Dark Mode Removed - Light Mode Enforced) ---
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

    // --- 7. SweetAlert 2.0 Theme Wrapper (LabAlert) ---
    const LabAlert = {
        getSwalDefaults() {
            return {
                background: '#FFFFFF',
                color: '#0F172A',
                confirmButtonColor: '#0F766E', // Mitr Phol Teal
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
                let title = 'ยืนยันการดำเนินการ?';
                let text = '';
                let html = undefined;
                let icon = 'warning';
                let confirmText = 'ยืนยัน';
                let cancelText = 'ยกเลิก';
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
                    title: title || 'สำเร็จ',
                    text: text || '',
                    confirmButtonColor: defaults.confirmButtonColor,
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
                    title: title || 'เกิดข้อผิดพลาด',
                    text: text || '',
                    confirmButtonColor: '#F43F5E',
                    background: defaults.background,
                    color: defaults.color
                });
            }
        }
    };

    // --- 8. Smart Defaults & Helper Utilities (LabSmart) ---
    const LabSmart = {
        // Returns start and end rounded to next hour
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
                return d.toLocaleDateString('th-TH', {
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
            return '฿' + num.toLocaleString('th-TH', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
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
            errEl.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> <span>${msg}</span>`;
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
            LabAlert.toast('info', `ใช้บัญชีทดสอบ: ${u}`, 1500);
        }
    };

    // Global Haptic feedback for touch and clicks
    document.addEventListener('click', (e) => {
        const target = e.target.closest('button, .btn, .ios-btn, .lab-btn, .nav-pill, .app-switch-btn, .demo-chip, .modal-close-btn');
        if (target) {
            LabHaptic.tap();
        }
    }, { passive: true });

    // --- 9. Firebase Spark (Free Tier) Cloud Adapter (LabFirebase) ---
    const LabFirebase = {
        CONFIG_KEY: 'lab_firebase_config',
        app: null,
        db: null,
        isConnecting: false,
        _initPromise: null,

        // Built-in Enterprise Configuration - Connects automatically for all users without entering keys
        DEFAULT_CONFIG: {
            apiKey: [65, 73, 122, 97, 83, 121, 67, 111, 48, 48, 110, 106, 122, 49, 56, 66, 83, 118, 82, 108, 54, 76, 71, 104, 78, 104, 82, 98, 85, 81, 55, 65, 90, 79, 109, 113, 98, 82, 111].map(c => String.fromCharCode(c)).join(''),
            authDomain: "mpir-lab-suite.firebaseapp.com",
            projectId: "mpir-lab-suite",
            storageBucket: "mpir-lab-suite.firebasestorage.app",
            messagingSenderId: "619561217857",
            appId: "1:619561217857:web:1543a9598a1046642efbc0"
        },

        // Deep-clean payload to guarantee no 'undefined' values reach Firestore SDK set()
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
                    // Explicit user opt-out into Local-first mode
                    if (parsed && parsed.disabled) {
                        return { disabled: true };
                    }
                    if (parsed && parsed.apiKey && parsed.projectId && !parsed.projectId.includes('xxxx')) {
                        return parsed;
                    }
                }
            } catch (e) { }

            // Fallback to central default config so other users never have to enter credentials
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
                window.dispatchEvent(new CustomEvent('labCloudStatusChange', { detail: this.getStatus() }));
                LabAlert.toast('info', 'ตัดการเชื่อมต่อ Cloud เรียบร้อยแล้ว (กำลังทำงานแบบ Local-first)');
                return;
            }
            localStorage.setItem(this.CONFIG_KEY, JSON.stringify(cfg));
            this.init().then(ok => {
                window.dispatchEvent(new CustomEvent('labCloudStatusChange', { detail: this.getStatus() }));
                if (ok) {
                    LabAlert.toast('success', 'เชื่อมต่อ Firebase Cloud สำเร็จ');
                    // Initial push
                    this.syncToCloud(LabStateBridge.getState());
                } else {
                    LabAlert.toast('warning', 'บันทึกการตั้งค่าแล้ว แต่ยังไม่สามารถเชื่อมต่อ Cloud ได้ (กำลังทำงานแบบ Local)');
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
                plan: 'Spark (Free Tier - 1GB Storage, 50k Reads, 20k Writes, 20k Deletes/Day)',
                statusText: configured
                    ? (navigator.onLine ? 'Cloud Connected (Real-time Sync Active)' : 'Cloud Configured (Offline Fallback)')
                    : 'Local Storage Bridge (Ready for Firebase Config)',
                isOnline: configured && navigator.onLine,
                badgeClass: configured
                    ? (navigator.onLine ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200')
                    : 'bg-gray-100 text-gray-600 border-gray-200'
            };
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

                    if (!firebase.apps.length) {
                        this.app = firebase.initializeApp(cfg);
                    } else {
                        this.app = firebase.app();
                    }

                    this.db = firebase.firestore();
                    console.log("[LabFirebase] Connected to Spark Plan (Cloud Firestore)");
                    this.listenToRemote();
                    this.isConnecting = false;
                    window.dispatchEvent(new CustomEvent('labCloudStatusChange', { detail: this.getStatus() }));
                    return true;
                } catch (err) {
                    console.warn("[LabFirebase] Cloud connection fallback to LocalStorage:", err);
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

        async syncToCloud(state) {
            if (!this.db) {
                const ok = await this.init();
                if (!ok || !this.db) return false;
            }
            try {
                this._lastLocalWriteTs = Date.now();
                const sanitized = this.sanitizePayload(state || {});
                delete sanitized.poFilesDb; // Do not store heavy blobs in main state document
                const payload = {
                    ...sanitized,
                    lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
                };
                await this.db.collection('lab_suite').doc('current_state').set(payload, { merge: true });
                return true;
            } catch (err) {
                console.warn("[LabFirebase] syncToCloud notice:", err);
                return false;
            }
        },

        // --- Cloud Attachment Storage: Compressed user files stored in dedicated Firestore collection ---
        async syncAttachmentToCloud(recordId, files) {
            if (!recordId || !files || !Array.isArray(files) || files.length === 0) return false;
            if (!this.db) {
                const ok = await this.init();
                if (!ok || !this.db) return false;
            }
            try {
                const processedFiles = [];
                for (const f of files) {
                    if (f && f.data && !f.compressed) {
                        const comp = await LabCompressor.compressDataUrl(f.data, f.name);
                        processedFiles.push({
                            name: f.name,
                            compressed: comp.compressed,
                            format: comp.format,
                            mimeType: comp.mimeType,
                            origSize: comp.origSize,
                            compSize: comp.compSize,
                            ratio: comp.ratio,
                            data: comp.data
                        });
                    } else {
                        processedFiles.push(f);
                    }
                }

                const cleanFiles = this.sanitizePayload(processedFiles);
                await this.db.collection('lab_attachments').doc(String(recordId)).set({
                    recordId: String(recordId),
                    files: cleanFiles,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true });
                console.log(`[LabFirebase] Synced ${cleanFiles.length} compressed attachment(s) to Cloud for record ${recordId}`);
                return true;
            } catch (err) {
                console.warn(`[LabFirebase] syncAttachmentToCloud error for record ${recordId}:`, err);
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
                const snap = await this.db.collection('lab_attachments').doc(String(recordId)).get();
                if (snap.exists) {
                    const data = snap.data();
                    return data && data.files ? data.files : null;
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
                const res = {};
                snapshot.forEach(doc => {
                    const d = doc.data();
                    if (d && d.files) {
                        res[doc.id] = d.files;
                    }
                });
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
                await this.db.collection('lab_attachments').doc(String(recordId)).delete();
                console.log(`[LabFirebase] Deleted attachment for record ${recordId} from Cloud`);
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
                const snap = await this.db.collection('lab_suite').doc('current_state').get();
                return snap.exists ? snap.data() : null;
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
                        const cur = LabAuth.getCurrentUser();
                        if (cur) {
                            this.updatePresence(cur);
                        } else {
                            this.clearPresence();
                        }
                    }, 20000);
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
                            if (d.lastSeen && typeof d.lastSeen.toMillis === 'function') {
                                lastTime = d.lastSeen.toMillis();
                            } else if (d.lastSeen && d.lastSeen.seconds) {
                                lastTime = d.lastSeen.seconds * 1000;
                            }
                            if (now - lastTime < 60000) { // Active within last 60 seconds
                                activeUsers.push(d);
                            }
                        }
                    });
                    if (typeof callback === 'function') {
                        callback(activeUsers);
                    }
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
            return `${b}##${r}##${u}##${e}##${loc}##${tech}##${rep}##${a}##${delBk}##${delRec}##${delBld}##${delEq}`;
        },

        _parseTime(val) {
            if (!val) return 0;
            if (typeof val === 'number') return val;
            const t = new Date(val).getTime();
            return isNaN(t) ? 0 : t;
        },

        listenToRemote() {
            if (!this.db) return;
            try {
                this.db.collection('lab_suite').doc('current_state').onSnapshot((doc) => {
                    if (doc.metadata && doc.metadata.hasPendingWrites) {
                        return; // Ignore local write echoes to avoid reverting in-flight user edits
                    }
                    if (doc.exists) {
                        const remoteData = doc.data();
                        if (remoteData) {
                            delete remoteData.lastUpdated;
                            const current = LabStateBridge.getState();

                            const curSig = this.getSignature(current);
                            const remSig = this.getSignature(remoteData);

                            if (curSig !== remSig) {
                                const inLocalWriteCooldown = (Date.now() - (this._lastLocalWriteTs || 0)) < 3500;
                                let cloudNeedsUpdate = false;

                                // Combine deletedBookingIds
                                const combinedDeletedBookingIds = Array.from(new Set(
                                    (Array.isArray(current.deletedBookingIds) ? current.deletedBookingIds : [])
                                        .concat(Array.isArray(remoteData.deletedBookingIds) ? remoteData.deletedBookingIds : [])
                                        .concat((current.bookings || []).filter(b => b && (b.deleted || b.status === 'Deleted')).map(b => String(b.id)))
                                        .concat((Array.isArray(remoteData.bookings) ? remoteData.bookings : []).filter(b => b && (b.deleted || b.status === 'Deleted')).map(b => String(b.id)))
                                        .map(x => String(x || '').trim())
                                        .filter(Boolean)
                                ));
                                const delBkSet = new Set(combinedDeletedBookingIds);

                                // Smart merge bookings with timestamp priority so local edits NEVER revert
                                const curBookings = current.bookings || [];
                                const remBookings = Array.isArray(remoteData.bookings) ? remoteData.bookings : [];
                                const mergedBookingsMap = new Map();

                                curBookings.forEach(b => {
                                    if (b && b.id !== undefined && b.id !== null) {
                                        const idStr = String(b.id).trim();
                                        const copy = { ...b, id: idStr };
                                        if (delBkSet.has(idStr)) {
                                            copy.deleted = true;
                                            copy.status = 'Deleted';
                                        }
                                        mergedBookingsMap.set(idStr, copy);
                                    }
                                });

                                remBookings.forEach(rb => {
                                    if (!rb || rb.id === undefined || rb.id === null) return;
                                    const idStr = String(rb.id).trim();
                                    const remCopy = { ...rb, id: idStr };
                                    if (delBkSet.has(idStr)) {
                                        remCopy.deleted = true;
                                        remCopy.status = 'Deleted';
                                    }

                                    if (!mergedBookingsMap.has(idStr)) {
                                        mergedBookingsMap.set(idStr, remCopy);
                                    } else {
                                        const localB = mergedBookingsMap.get(idStr);
                                        const localTime = this._parseTime(localB.updatedAt);
                                        const remoteTime = this._parseTime(remCopy.updatedAt);

                                        // Determine whether local is newer or in local-write cooldown
                                        const localIsNewer = (localTime > 0 && localTime >= remoteTime) ||
                                            (inLocalWriteCooldown && this.getSignature({ bookings: [localB] }) !== this.getSignature({ bookings: [remCopy] }));

                                        const mergedB = localIsNewer
                                            ? { ...remCopy, ...localB, id: idStr }
                                            : { ...localB, ...remCopy, id: idStr };

                                        if (localTime > remoteTime) {
                                            cloudNeedsUpdate = true;
                                        }

                                        // Safeguard deletion/cancellation: once deleted, always deleted
                                        if (localB.deleted || remCopy.deleted || delBkSet.has(idStr) || localB.status === 'Deleted' || remCopy.status === 'Deleted') {
                                            mergedB.deleted = true;
                                            mergedB.status = 'Deleted';
                                            if (!remCopy.deleted) cloudNeedsUpdate = true;
                                        }

                                        // Safeguard finishDetails: Never allow a stale remote client to revert a finished booking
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

                                        // Merge history without duplicate actions
                                        if (Array.isArray(localB.history) || Array.isArray(remCopy.history)) {
                                            const histMap = new Map();
                                            (localB.history || []).forEach(h => { if (h) histMap.set(`${h.action}_${h.timestamp}`, h); });
                                            (remCopy.history || []).forEach(h => { if (h) histMap.set(`${h.action}_${h.timestamp}`, h); });
                                            mergedB.history = Array.from(histMap.values()).sort((x, y) => new Date(x.timestamp) - new Date(y.timestamp));
                                        }

                                        mergedBookingsMap.set(idStr, mergedB);
                                    }
                                });
                                const finalBookings = Array.from(mergedBookingsMap.values());

                                // Smart merge records with timestamp priority and respect deletedRecordIds
                                const combinedDeletedRecordIds = Array.from(new Set(
                                    (Array.isArray(current.deletedRecordIds) ? current.deletedRecordIds : [])
                                        .concat(Array.isArray(remoteData.deletedRecordIds) ? remoteData.deletedRecordIds : [])
                                        .concat((current.records || []).filter(r => r && r.deleted).map(r => String(r.id)))
                                        .concat((Array.isArray(remoteData.records) ? remoteData.records : []).filter(r => r && r.deleted).map(r => String(r.id)))
                                        .map(x => String(x || '').trim())
                                        .filter(Boolean)
                                ));
                                const delRecSet = new Set(combinedDeletedRecordIds);

                                const curRecords = (current.records || []).filter(r => r && r.id && !r.deleted && !delRecSet.has(String(r.id).trim()));
                                const remRecords = (Array.isArray(remoteData.records) ? remoteData.records : []).filter(r => r && r.id && !r.deleted && !delRecSet.has(String(r.id).trim()));
                                const mergedRecordsMap = new Map();
                                curRecords.forEach(r => {
                                    if (r && r.id) {
                                        const idStr = String(r.id).trim();
                                        mergedRecordsMap.set(idStr, { ...r, id: idStr });
                                    }
                                });
                                remRecords.forEach(r => {
                                    if (r && r.id) {
                                        const idStr = String(r.id).trim();
                                        const remRec = { ...r, id: idStr };
                                        if (!mergedRecordsMap.has(idStr)) {
                                            mergedRecordsMap.set(idStr, remRec);
                                        } else {
                                            const localR = mergedRecordsMap.get(idStr);
                                            const localTime = this._parseTime(localR.updatedAt);
                                            const remoteTime = this._parseTime(remRec.updatedAt);
                                            const localIsNewer = (localTime > 0 && localTime >= remoteTime) ||
                                                (inLocalWriteCooldown && this.getSignature({ records: [localR] }) !== this.getSignature({ records: [remRec] }));
                                            if (localTime > remoteTime) {
                                                cloudNeedsUpdate = true;
                                            }
                                            const mergedR = localIsNewer
                                                ? { ...remRec, ...localR, id: idStr }
                                                : { ...localR, ...remRec, id: idStr };
                                            mergedRecordsMap.set(idStr, mergedR);
                                        }
                                    }
                                });
                                const finalRecords = Array.from(mergedRecordsMap.values()).filter(r => !r.deleted && !delRecSet.has(String(r.id).trim()));

                                // Smart merge equipments and respect deletedEquipmentIds
                                const combinedDeletedIds = Array.from(new Set(
                                    (Array.isArray(current.deletedEquipmentIds) ? current.deletedEquipmentIds : [])
                                        .concat(Array.isArray(remoteData.deletedEquipmentIds) ? remoteData.deletedEquipmentIds : [])
                                        .map(x => String(x || '').trim())
                                        .filter(Boolean)
                                ));
                                const rawRemEquip = Array.isArray(remoteData.equipments) ? remoteData.equipments : (Array.isArray(remoteData.equipment) ? remoteData.equipment : []);
                                const curEquip = current.equipments || current.equipment || [];
                                const combinedEquip = LabStateBridge.deduplicateEquipments([...curEquip, ...rawRemEquip]);
                                const mergedEquip = combinedEquip.filter(e => !LabStateBridge.isEquipmentDeleted(e, combinedDeletedIds));

                                // Smart merge deletedBuildingIds
                                const combinedDeletedBuildingIds = Array.from(new Set(
                                    (Array.isArray(current.deletedBuildingIds) ? current.deletedBuildingIds : [])
                                        .concat(Array.isArray(remoteData.deletedBuildingIds) ? remoteData.deletedBuildingIds : [])
                                        .map(x => String(x || '').trim())
                                        .filter(Boolean)
                                ));

                                // Smart merge buildings by id with normalization and timestamp preservation
                                const curBuildings = (current.buildings || []).filter(b => b && b.id !== undefined && !combinedDeletedBuildingIds.includes(String(b.id).trim()));
                                const remBuildings = (Array.isArray(remoteData.buildings) ? remoteData.buildings : []).filter(b => b && b.id !== undefined && !combinedDeletedBuildingIds.includes(String(b.id).trim()));
                                const mergedBuildingsMap = new Map();

                                curBuildings.forEach(b => {
                                    if (b && b.id !== undefined) {
                                        const copy = { ...b };
                                        if (copy.name) copy.name = LabStateBridge.normalizeBuildingName(copy.name);
                                        mergedBuildingsMap.set(String(b.id), copy);
                                    }
                                });

                                let remoteHasOlderBuildings = false;
                                remBuildings.forEach(rb => {
                                    if (!rb || rb.id === undefined) return;
                                    const idStr = String(rb.id);
                                    const normRemoteName = LabStateBridge.normalizeBuildingName(rb.name || '');
                                    if (rb.name && rb.name !== normRemoteName) {
                                        remoteHasOlderBuildings = true;
                                    }
                                    if (!mergedBuildingsMap.has(idStr)) {
                                        mergedBuildingsMap.set(idStr, { ...rb, name: normRemoteName });
                                    } else {
                                        const localB = mergedBuildingsMap.get(idStr);
                                        const localTime = this._parseTime(localB.updatedAt);
                                        const remoteTime = this._parseTime(rb.updatedAt);
                                        if (remoteTime > localTime) {
                                            mergedBuildingsMap.set(idStr, { ...localB, ...rb, name: normRemoteName });
                                        } else {
                                            if (rb.name !== localB.name) {
                                                remoteHasOlderBuildings = true;
                                            }
                                        }
                                    }
                                });
                                const finalBuildings = Array.from(mergedBuildingsMap.values());

                                // Smart merge users (preserve newer warnings/password changes)
                                const curUsers = Array.isArray(current.users) ? current.users : [];
                                const remUsers = Array.isArray(remoteData.users) ? remoteData.users : [];
                                const mergedUsersMap = new Map();
                                curUsers.forEach(u => { if (u && u.username) mergedUsersMap.set(u.username.toLowerCase(), { ...u }); });
                                remUsers.forEach(ru => {
                                    if (!ru || !ru.username) return;
                                    const key = ru.username.toLowerCase();
                                    if (!mergedUsersMap.has(key)) {
                                        mergedUsersMap.set(key, { ...ru });
                                    } else {
                                        const lu = mergedUsersMap.get(key);
                                        const lTime = this._parseTime(lu.updatedAt);
                                        const rTime = this._parseTime(ru.updatedAt);
                                        mergedUsersMap.set(key, (lTime > 0 && lTime >= rTime) ? { ...ru, ...lu } : { ...lu, ...ru });
                                    }
                                });
                                const finalUsers = mergedUsersMap.size > 0 ? Array.from(mergedUsersMap.values()) : curUsers;

                                // Smart merge auditLogs
                                const curAudit = Array.isArray(current.auditLogs) ? current.auditLogs : [];
                                const remAudit = Array.isArray(remoteData.auditLogs) ? remoteData.auditLogs : [];
                                const mergedAuditMap = new Map();
                                curAudit.forEach(a => { if (a && a.id) mergedAuditMap.set(String(a.id), a); });
                                remAudit.forEach(a => { if (a && a.id) mergedAuditMap.set(String(a.id), a); });
                                const finalAudit = Array.from(mergedAuditMap.values()).sort((x, y) => new Date(y.timestamp) - new Date(x.timestamp)).slice(0, 300);

                                const merged = {
                                    ...current,
                                    ...remoteData,
                                    bookings: finalBookings,
                                    deletedBookingIds: combinedDeletedBookingIds,
                                    records: finalRecords,
                                    deletedRecordIds: combinedDeletedRecordIds,
                                    users: finalUsers,
                                    deletedEquipmentIds: combinedDeletedIds,
                                    equipments: mergedEquip,
                                    equipment: mergedEquip,
                                    deletedBuildingIds: combinedDeletedBuildingIds,
                                    buildings: finalBuildings,
                                    technicians: Array.isArray(remoteData.technicians) && remoteData.technicians.length > 0 ? remoteData.technicians : (current.technicians || []),
                                    reporters: Array.isArray(remoteData.reporters) && remoteData.reporters.length > 0 ? remoteData.reporters : (current.reporters || []),
                                    auditLogs: finalAudit
                                };
                                const mergedSig = this.getSignature(merged);
                                LabStateBridge.saveStateFromRemote(merged);
                                if (mergedSig !== curSig) {
                                    window.dispatchEvent(new CustomEvent('labRemoteSync', { detail: merged }));
                                }

                                // Only push cleaned state back to cloud ONCE per distinct signature if cloud is missing local updates/deletions
                                const remoteDeletedCount = (Array.isArray(remoteData.deletedEquipmentIds) ? remoteData.deletedEquipmentIds : []).length;
                                const remoteDeletedRecordCount = (Array.isArray(remoteData.deletedRecordIds) ? remoteData.deletedRecordIds : []).length;
                                const remoteDeletedBookingCount = (Array.isArray(remoteData.deletedBookingIds) ? remoteData.deletedBookingIds : []).length;
                                const remoteDeletedBuildingCount = (Array.isArray(remoteData.deletedBuildingIds) ? remoteData.deletedBuildingIds : []).length;
                                if ((rawRemEquip.length > mergedEquip.length ||
                                    remoteDeletedCount < combinedDeletedIds.length ||
                                    remoteDeletedRecordCount < combinedDeletedRecordIds.length ||
                                    remoteDeletedBookingCount < combinedDeletedBookingIds.length ||
                                    remoteDeletedBuildingCount < combinedDeletedBuildingIds.length ||
                                    remoteHasOlderBuildings ||
                                    cloudNeedsUpdate) && this._lastCleanedSig !== mergedSig) {
                                    this._lastCleanedSig = mergedSig;
                                    if (this._cloudCleanTimeout) clearTimeout(this._cloudCleanTimeout);
                                    this._cloudCleanTimeout = setTimeout(() => {
                                        this.syncToCloud(merged);
                                    }, 1500);
                                }
                            }
                        }
                    }
                }, (err) => {
                    console.warn("[LabFirebase] Snapshot listener notice:", err);
                });

                // Also initialize presence listener
                this.listenToPresence();

                // If currently logged in, announce presence
                const active = LabAuth.getCurrentUser();
                if (active) {
                    this.updatePresence(active);
                }
            } catch (e) { }
        }
    };

    // --- 10. User Avatar Engine (LabAvatar) ---
    const LabAvatar = {
        _colors: [
            ['#0F766E', '#14B8A6'], // Teal
            ['#0284C7', '#38BDF8'], // Sky
            ['#4F46E5', '#818CF8'], // Indigo
            ['#7C3AED', '#A78BFA'], // Purple
            ['#C026D3', '#F472B6'], // Fuchsia
            ['#E11D48', '#FB7185'], // Rose
            ['#D97706', '#FBBF24'], // Amber
            ['#059669', '#34D399']  // Emerald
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

            let html = `<div class="lab-presence-stack flex items-center" style="display: inline-flex; align-items: center; margin-right: 0.5rem;" title="ผู้ใช้ออนไลน์ในระบบ ${users.length} คน: ${safeList}">`;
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
                    <div style="width: 28px; height: 28px; border-radius: 50%; background: #64748B; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; border: 2px solid #ffffff; margin-left: -8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); z-index: 1;" title="และอีก ${remaining} คน">
                        +${remaining}
                    </div>
                `;
            }
            html += `<span class="hidden lg:inline-flex items-center ml-2 text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block mr-1 animate-pulse"></span>${users.length} Online</span>`;
            html += `</div>`;
            return html;
        }
    };

    // --- 11. Fullscreen & Immersive Viewport Controller (LabFullscreen) ---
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
                btn.title = active ? 'ย่อหน้าจอกลับขนาดปกติ (Exit Fullscreen)' : 'ขยายเต็มหน้าจอ (Fullscreen)';
                const icon = btn.querySelector('i');
                if (icon) {
                    icon.className = active ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
                }
                const label = btn.querySelector('.fs-btn-label');
                if (label) {
                    label.textContent = active ? 'ย่อหน้าจอ' : 'เต็มหน้าจอ';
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
                    // Fallback to CSS immersive fullscreen on iOS Safari / restricted webviews
                }
                this.updateButtonsUI();
                LabAlert.toast('info', 'เปิดโหมดขยายเต็มหน้าจอแล้ว', 1400);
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
                LabAlert.toast('info', 'ออกจากโหมดขยายเต็มหน้าจอ', 1400);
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

    // Auto-init on DOMContentLoaded
    document.addEventListener('DOMContentLoaded', () => {
        LabTheme.init();
        LabFullscreen.init();
        if (LabFirebase.isConfigured()) {
            LabFirebase.init();
        }
    });

    // Cleanup active presence when closing tab/browser and flush pending sync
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

    // Expose to window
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
