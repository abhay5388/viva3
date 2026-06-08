window.INSTRUMENTS = [
  {
    "id": "microscope_slides",
    "name": "Microscope Slides",
    "category": "Hematology",
    "categoryIcon": "\ud83d\udd2c",
    "card_identification": {
      "material": "Glass",
      "dimensions": "75 x 25 mm (3x1 inches)",
      "distinguishing_features": "Flat, rectangular, transparent. May have frosted end for labeling.",
      "how_to_identify": "Look for thin rectangular glass pieces in a box. Frosted edges indicate the labeling area."
    },
    "card_uses": {
      "primary_use": "Holding specimens for microscopic examination",
      "department": "All Pathology Departments",
      "tests": [
        "Peripheral Blood Smear",
        "Tissue Sections",
        "Urine Sediment",
        "Gram Stain"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Always hold by the edges to prevent fingerprints.",
        "Ensure slide is grease-free before making a blood smear by wiping with alcohol."
      ],
      "mnemonics": []
    },
    "hints_identification": [
      "Transparent rectangular object",
      "Used to hold specimens",
      "Placed on the microscope stage"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "microscope_slides.png"
  },
  {
    "id": "coverslips",
    "name": "Coverslips",
    "category": "Hematology",
    "categoryIcon": "\ud83d\udd2c",
    "card_identification": {
      "material": "Very thin glass or plastic",
      "dimensions": "Usually 18x18mm or 22x22mm",
      "distinguishing_features": "Extremely fragile, square or rectangular.",
      "how_to_identify": "Tiny, paper-thin square glass pieces, usually stored in small plastic boxes."
    },
    "card_uses": {
      "primary_use": "Placed over a specimen on a slide to protect it and flatten it",
      "tests": [
        "Wet mount preparations",
        "Urine microscopy",
        "Histopathology mounting"
      ],
      "precautions": [
        "Handle very gently, they break easily.",
        "Avoid trapping air bubbles when placing over a wet mount."
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Maintains a uniform thickness of the fluid layer.",
        "Prevents the objective lens from touching the specimen."
      ]
    },
    "hints_identification": [
      "Tiny, fragile glass square",
      "Placed on top of a slide",
      "Protects the microscope lens"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "coverslips.png"
  },
  {
    "id": "wintrobe_tube",
    "name": "Wintrobe Tube and Stand",
    "category": "Hematology",
    "categoryIcon": "\ud83e\ude78",
    "card_identification": {
      "material": "Thick Glass",
      "dimensions": "11 cm long, 2.5 mm internal diameter",
      "distinguishing_features": "Closed at one end. Double graduation scale (0-100 down for ESR, 100-0 up for PCV).",
      "how_to_identify": "Look for a short, thick-walled glass tube closed at the bottom with red/white dual markings."
    },
    "card_uses": {
      "primary_use": "Estimation of ESR (Erythrocyte Sedimentation Rate) and PCV (Packed Cell Volume)",
      "department": "Hematology",
      "tests": [
        "Wintrobe ESR",
        "Microhematocrit/PCV (by centrifugation)"
      ],
      "normal_values": {
        "ESR_Male": "0-9 mm/hr",
        "ESR_Female": "0-20 mm/hr",
        "PCV_Male": "40-54%",
        "PCV_Female": "36-47%"
      }
    },
    "clinical_notes": {
      "exam_tips": [
        "Uses EDTA blood, NOT citrate.",
        "Read the scale from top to bottom (0 at top) for ESR.",
        "Read from bottom to top (10 at top) for PCV."
      ]
    },
    "hints_identification": [
      "Short glass tube closed at one end",
      "Has two sets of markings",
      "Used for both ESR and PCV"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "wintrobe_stand.jpg"
  },
  {
    "id": "westergren_tube",
    "name": "Westergren Tube and Stand",
    "category": "Hematology",
    "categoryIcon": "\ud83e\ude78",
    "card_identification": {
      "material": "Glass or Plastic",
      "dimensions": "30 cm long, 2.5 mm internal diameter",
      "distinguishing_features": "Open at both ends. Single scale 0-200 mm from top to bottom.",
      "how_to_identify": "Very long, thin pipette open at both ends, mounted on a special rack."
    },
    "card_uses": {
      "primary_use": "Estimation of Erythrocyte Sedimentation Rate (ESR)",
      "department": "Hematology",
      "tests": [
        "Westergren ESR (ICSH recommended method)"
      ]
    },
    "contents_additives": {
      "additive": "3.8% Sodium Citrate",
      "ratio": "1 part citrate : 4 parts blood"
    },
    "clinical_notes": {
      "exam_tips": [
        "Most accurate and ICSH recommended method for ESR.",
        "Must be kept perfectly vertical on a vibration-free surface.",
        "Read exactly after 1 hour."
      ]
    },
    "hints_identification": [
      "Long pipette open at both ends",
      "Graduated 0 to 200",
      "ICSH standard method for ESR"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "westergrens_pipette.jpg"
  },
  {
    "id": "neubauer_chamber",
    "name": "Neubauer Chamber (Improved)",
    "category": "Hematology",
    "categoryIcon": "\ud83d\udd2c",
    "card_identification": {
      "material": "Thick special glass",
      "distinguishing_features": "Thick glass slide with an H-shaped trough. Central area has a microscopic ruled grid.",
      "how_to_identify": "Looks like a very thick microscope slide with a metallic/reflective H-shape in the middle."
    },
    "card_uses": {
      "primary_use": "Manual counting of cells in body fluids",
      "tests": [
        "Total Leukocyte Count (TLC)",
        "Total RBC Count",
        "Platelet Count",
        "Sperm Count",
        "CSF Cell Count"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Depth of the chamber is exactly 0.1 mm.",
        "RBCs are counted in 5 small central squares. WBCs are counted in 4 large corner squares.",
        "Always discard the first few drops from the pipette before charging the chamber."
      ]
    },
    "hints_identification": [
      "Thick glass slide",
      "H-shaped grooves in the center",
      "Used for counting blood cells manually"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "neubauer_chamber.png"
  },
  {
    "id": "blood_group_tiles",
    "name": "Blood Group Tiles",
    "category": "Hematology",
    "categoryIcon": "\ud83e\ude78",
    "card_identification": {
      "material": "White Porcelain or Ceramic (sometimes plastic)",
      "distinguishing_features": "White flat plate with multiple shallow circular depressions/wells.",
      "how_to_identify": "White ceramic tile with multiple wells to hold liquid drops."
    },
    "card_uses": {
      "primary_use": "ABO and Rh Blood Grouping by slide/tile method",
      "tests": [
        "Blood typing (agglutination observation)"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "The white background enhances the visibility of red cell agglutination.",
        "Wait 2 minutes and rock gently before declaring a negative result."
      ]
    },
    "hints_identification": [
      "White ceramic plate",
      "Multiple shallow wells",
      "Used to see agglutination clearly"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "blood_group_tiles.png"
  },
  {
    "id": "blood_group_antisera",
    "name": "Blood Group Antisera (Anti-A, Anti-B, Anti-D)",
    "category": "Hematology",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Small plastic dropper bottles",
      "color_coding": "Anti-A (Blue), Anti-B (Yellow), Anti-D (Colorless/Grey)",
      "how_to_identify": "Three small dropper bottles typically bundled together in blue, yellow, and clear/grey colors."
    },
    "card_uses": {
      "primary_use": "Detecting A, B, and Rh(D) antigens on red blood cells",
      "tests": [
        "Forward blood typing"
      ]
    },
    "clinical_notes": {
      "mnemonics": [
        "Color code: Anti-A is Blue (A for Azure/Blue), Anti-B is Yellow (B for Banana/Yellow)"
      ],
      "exam_tips": [
        "Always check the expiry date.",
        "Store at 2-8\u00b0C when not in use.",
        "Agglutination with Anti-D confirms Rh positive."
      ]
    },
    "hints_identification": [
      "Three small dropper bottles",
      "Blue, Yellow, and Clear colors",
      "Reagents for blood typing"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "blood_group_antisera.png"
  },
  {
    "id": "sahlis_haemoglobinometer",
    "name": "Sahli's Haemoglobinometer",
    "category": "Hematology",
    "categoryIcon": "\ud83e\ude78",
    "card_identification": {
      "material": "Plastic/Bakelite comparator box with glass tubes",
      "distinguishing_features": "Comparator box containing two non-fading brown tinted glass standards. Central slot for the graduated hemoglobin tube.",
      "how_to_identify": "A black box with brown glass windows and a slot in the middle for a tube."
    },
    "card_uses": {
      "primary_use": "Estimation of Hemoglobin concentration by acid hematin method",
      "tests": [
        "Hemoglobin estimation"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Uses N/10 HCl to convert Hb to brown Acid Hematin.",
        "Wait for 10 minutes for maximum color development.",
        "Not perfectly accurate because it cannot measure carboxyhemoglobin or methemoglobin."
      ]
    },
    "hints_identification": [
      "Black comparator box",
      "Two brown glass strips",
      "Used to measure Hb by color matching"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "sahlis_haemoglobinometer.png"
  },
  {
    "id": "sahlis_pipette",
    "name": "Haemoglobin Pipette (Sahli pipette)",
    "category": "Hematology",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Glass",
      "distinguishing_features": "Capillary pipette with a single graduation mark at 20 \u00b5l (0.02 ml). No bulb.",
      "how_to_identify": "Thin glass pipette with exactly ONE mark at 20 cmm/\u00b5l."
    },
    "card_uses": {
      "primary_use": "To measure exactly 20 \u00b5l of blood for Sahli's Hemoglobin estimation",
      "tests": [
        "Sahli's Hb estimation"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Do not blow out the blood; rinse the pipette 2-3 times in the acid to ensure all blood is transferred.",
        "Wipe the outside of the tip before discharging to avoid excess blood."
      ]
    },
    "hints_identification": [
      "Thin glass pipette without a bulb",
      "Single mark at 20 \u00b5l",
      "Used with the Sahli comparator"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "sahlis_pipette.png"
  },
  {
    "id": "thoma_pipettes",
    "name": "WBC / RBC Diluting Pipettes (Thoma)",
    "category": "Hematology",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Glass",
      "distinguishing_features": "Pipettes with a mixing bulb containing a small glass bead.",
      "how_to_identify": "RBC pipette: Red bead, markings 0.5, 1, 101. WBC pipette: White bead, markings 0.5, 1, 11."
    },
    "card_uses": {
      "primary_use": "Diluting blood for manual cell counting in a Neubauer chamber",
      "tests": [
        "TRBC (1:200 dilution)",
        "TLC/WBC (1:20 dilution)"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "The bead helps in mixing and identifying the pipette.",
        "WBC diluting fluid destroys RBCs (contains glacial acetic acid).",
        "RBC diluting fluid (Hayem's/Dacie's) preserves RBCs."
      ]
    },
    "hints_identification": [
      "Pipette with a bulb in the middle",
      "Bulb contains a red or white bead",
      "Used for manual cell counting"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "thoma_pipettes.png"
  },
  {
    "id": "syringes_general",
    "name": "Syringes (various gauges)",
    "category": "Blood Collection",
    "categoryIcon": "\ud83d\udc89",
    "card_identification": {
      "material": "Plastic, stainless steel needle",
      "distinguishing_features": "Barrel, plunger, and needle hub. Color-coded by gauge size.",
      "how_to_identify": "Standard medical syringe. Check the plastic hub color for gauge size."
    },
    "card_uses": {
      "primary_use": "Venipuncture, drug administration, fluid aspiration",
      "normal_values": {
        "18G_Green": "Blood bank/donation",
        "20G_Pink": "Routine adult IV/draw",
        "22G_Blue": "Pediatric/elderly small veins",
        "24G_Yellow": "Neonates"
      }
    },
    "clinical_notes": {
      "exam_tips": [
        "Larger gauge number = smaller needle diameter.",
        "Always draw back the plunger slightly before injecting to ensure you aren't in a vessel (unless doing an IV)."
      ]
    },
    "hints_identification": [
      "Has a barrel and plunger",
      "Color-coded hub indicates size",
      "Used for venipuncture"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "syringes_general.png"
  },
  {
    "id": "lancets",
    "name": "Lancets",
    "category": "Blood Collection",
    "categoryIcon": "\ud83e\ude78",
    "card_identification": {
      "material": "Plastic casing, steel blade",
      "distinguishing_features": "Small, single-use, retractable spring-loaded needle.",
      "how_to_identify": "Small plastic device with a push-button or twist-off cap."
    },
    "card_uses": {
      "primary_use": "Capillary blood sampling by finger prick or heel prick",
      "tests": [
        "Blood sugar (glucometer)",
        "Bleeding Time (Duke method)",
        "Neonatal screening"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Adult site: lateral aspect of middle or ring finger (less innervated, less painful).",
        "Infant site: lateral aspect of the heel.",
        "Discard the first drop of blood as it contains tissue fluid."
      ]
    },
    "hints_identification": [
      "Small plastic prick device",
      "Used for capillary blood",
      "Common for diabetes testing"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "lancets.png"
  },
  {
    "id": "vacutainer_red",
    "name": "Vacutainer \u2014 Red Top (No additive / SST)",
    "category": "Blood Collection",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Plastic/Glass tube",
      "color_coding": "Red Top",
      "distinguishing_features": "Vacuum-sealed tube. Usually plain, may contain silica particles as a clot activator."
    },
    "card_uses": {
      "primary_use": "Collecting serum for biochemistry and serology",
      "tests": [
        "LFT",
        "KFT/RFT",
        "Electrolytes",
        "Lipid Profile",
        "Serology (Widal, HBsAg)",
        "Hormones"
      ]
    },
    "contents_additives": {
      "additive": "None (or Silica clot activator)",
      "mechanism": "Allows blood to clot naturally to separate serum."
    },
    "clinical_notes": {
      "exam_tips": [
        "Takes 30-60 minutes to clot fully before centrifugation.",
        "Yields SERUM (no clotting factors), unlike plasma."
      ]
    },
    "hints_identification": [
      "Red colored cap",
      "Yields serum",
      "Used for routine biochemistry"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "vacutainer_red.png"
  },
  {
    "id": "vacutainer_gray",
    "name": "Vacutainer \u2014 Gray Top",
    "category": "Blood Collection",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Plastic/Glass tube",
      "color_coding": "Gray Top"
    },
    "card_uses": {
      "primary_use": "Glucose estimation",
      "tests": [
        "Fasting/PP Blood Sugar",
        "Glucose Tolerance Test (GTT)",
        "Blood Alcohol levels"
      ]
    },
    "contents_additives": {
      "additive": "Sodium Fluoride + Potassium Oxalate",
      "mechanism": "Fluoride inhibits Enolase (stops glycolysis). Oxalate acts as anticoagulant."
    },
    "clinical_notes": {
      "exam_tips": [
        "Without fluoride, blood glucose drops by 5-7% per hour due to RBC glycolysis.",
        "Do NOT use for enzymes (fluoride inhibits many enzymes)."
      ]
    },
    "hints_identification": [
      "Gray colored cap",
      "Contains Fluoride",
      "Used strictly for glucose"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "vacutainer_gray.png"
  },
  {
    "id": "vacutainer_purple",
    "name": "Vacutainer \u2014 Purple/Lavender Top",
    "category": "Blood Collection",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Plastic/Glass tube",
      "color_coding": "Purple / Lavender Top"
    },
    "card_uses": {
      "primary_use": "Routine Hematology testing",
      "tests": [
        "Complete Blood Count (CBC)",
        "Peripheral Smear",
        "HbA1c",
        "Reticulocyte count"
      ]
    },
    "contents_additives": {
      "additive": "EDTA (K2 or K3)",
      "mechanism": "Chelates calcium, irreversibly preventing coagulation."
    },
    "clinical_notes": {
      "exam_tips": [
        "Preserves cellular morphology best.",
        "Excess EDTA causes RBC shrinkage and falsely low PCV.",
        "Cannot be used for calcium estimation (calcium is chelated)."
      ]
    },
    "hints_identification": [
      "Purple colored cap",
      "Contains EDTA",
      "Used for Complete Blood Count (CBC)"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "vacutainer_purple.png"
  },
  {
    "id": "vacutainer_blue",
    "name": "Vacutainer \u2014 Light Blue Top",
    "category": "Blood Collection",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Plastic/Glass tube",
      "color_coding": "Light Blue Top"
    },
    "card_uses": {
      "primary_use": "Coagulation studies",
      "tests": [
        "Prothrombin Time (PT/INR)",
        "Activated Partial Thromboplastin Time (APTT)",
        "D-Dimer"
      ]
    },
    "contents_additives": {
      "additive": "3.2% Sodium Citrate",
      "mechanism": "Reversibly binds calcium.",
      "ratio": "1 part citrate : 9 parts blood exactly."
    },
    "clinical_notes": {
      "exam_tips": [
        "Strict 1:9 ratio is critical for accurate coagulation tests.",
        "Must be filled exactly to the fill line."
      ]
    },
    "hints_identification": [
      "Light Blue colored cap",
      "Contains Sodium Citrate (1:9)",
      "Used for PT/INR"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "vacutainer_blue.png"
  },
  {
    "id": "vacutainer_green",
    "name": "Vacutainer \u2014 Green Top",
    "category": "Blood Collection",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Plastic/Glass tube",
      "color_coding": "Green Top"
    },
    "card_uses": {
      "primary_use": "Plasma biochemistry and stat chemistry",
      "tests": [
        "Emergency biochemistry",
        "Ammonia levels",
        "Arterial Blood Gas (ABG)"
      ]
    },
    "contents_additives": {
      "additive": "Sodium or Lithium Heparin",
      "mechanism": "Activates Antithrombin III, inhibiting thrombin."
    },
    "clinical_notes": {
      "exam_tips": [
        "Avoid for peripheral smears because heparin causes a blue background on Romanowsky stains.",
        "Do not use for PCR as heparin inhibits Taq polymerase."
      ]
    },
    "hints_identification": [
      "Green colored cap",
      "Contains Heparin",
      "Used for STAT emergency labs"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "vacutainer_green.png"
  },
  {
    "id": "vacutainer_yellow",
    "name": "Vacutainer \u2014 Yellow Top",
    "category": "Blood Collection",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Plastic/Glass tube",
      "color_coding": "Yellow Top"
    },
    "card_uses": {
      "primary_use": "Microbiology and specialized immunology",
      "tests": [
        "Blood Culture",
        "HLA Typing",
        "Paternity Testing"
      ]
    },
    "contents_additives": {
      "additive": "Sodium Polyanethol Sulfonate (SPS) or ACD",
      "mechanism": "SPS inhibits phagocytosis and complement activation, helping bacteria survive."
    },
    "clinical_notes": {
      "exam_tips": [
        "Usually the first tube drawn in the order of draw (if sterile culture).",
        "SPS neutralizes certain antibiotics (aminoglycosides)."
      ]
    },
    "hints_identification": [
      "Yellow colored cap",
      "Contains SPS",
      "Used for Blood Cultures"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "vacutainer_yellow.png"
  },
  {
    "id": "vacutainer_pink",
    "name": "Vacutainer \u2014 Pink Top",
    "category": "Blood Collection",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Plastic/Glass tube",
      "color_coding": "Pink Top"
    },
    "card_uses": {
      "primary_use": "Blood Bank Testing",
      "tests": [
        "Blood Grouping",
        "Cross-matching",
        "Coombs Test"
      ]
    },
    "contents_additives": {
      "additive": "K2 EDTA",
      "mechanism": "Chelates calcium. (Similar to purple top but with strict blood bank labeling standards)."
    },
    "clinical_notes": {
      "exam_tips": [
        "Pink tubes are specially designed with larger labels to meet strict AABB blood bank patient ID requirements."
      ]
    },
    "hints_identification": [
      "Pink colored cap",
      "Contains EDTA",
      "Exclusively used for Blood Bank"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "vacutainer_pink.png"
  },
  {
    "id": "blood_bags",
    "name": "Blood Bags (Single / Double / Triple)",
    "category": "Blood Collection",
    "categoryIcon": "\ud83e\ude78",
    "card_identification": {
      "material": "Medical grade PVC (Polyvinyl chloride)",
      "distinguishing_features": "Large sterile plastic bag with tubing and attached needle. May have 1 or 2 satellite bags attached.",
      "how_to_identify": "Looks like an IV fluid bag but with an attached thick needle and satellite pouches."
    },
    "card_uses": {
      "primary_use": "Collection, separation, and storage of donor blood",
      "tests": [
        "Whole Blood (Single bag)",
        "Packed RBCs, FFP, Platelets (Triple bag separation)"
      ]
    },
    "contents_additives": {
      "additive": "CPDA-1 or SAGM",
      "mechanism": "Citrate (anticoagulant), Phosphate (ATP buffer), Dextrose (energy), Adenine (ATP synthesis)."
    },
    "clinical_notes": {
      "exam_tips": [
        "Shelf life: CPDA-1 is 35 days, SAGM is 42 days.",
        "Platelets are stored at 20-24\u00b0C with constant agitation for 5 days.",
        "FFP stored at -30\u00b0C for up to 1 year."
      ]
    },
    "hints_identification": [
      "Large sterile plastic bag",
      "Contains liquid preservative",
      "Has attached tubing and needle"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "blood_bags.png"
  },
  {
    "id": "test_tubes_plain",
    "name": "Test Tubes (plain glass)",
    "category": "Blood Collection",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Borosilicate glass",
      "distinguishing_features": "Plain glass cylinder with U-shaped bottom. No markings.",
      "how_to_identify": "Standard, generic glass tube."
    },
    "card_uses": {
      "primary_use": "General mixing, heating, and holding of fluids",
      "tests": [
        "Benedict's test for urine sugar",
        "Rothera's test",
        "Manual cross-matching"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Borosilicate glass can withstand heating over a Bunsen burner.",
        "Clean thoroughly with distilled water after use."
      ]
    },
    "hints_identification": [
      "Clear glass cylinder",
      "U-shaped bottom",
      "No colored caps or vacuum"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "test_tubes_plain.png"
  },
  {
    "id": "syringe_10ml_fnac",
    "name": "10 ml Syringe for FNAC",
    "category": "Histopathology",
    "categoryIcon": "\ud83d\udd2c",
    "card_identification": {
      "material": "Plastic",
      "dimensions": "10 ml capacity, usually with 22G or 23G needle",
      "distinguishing_features": "Standard 10 ml syringe, often attached to a pistol grip handle (Cameco syringe pistol).",
      "how_to_identify": "A larger volume syringe than routine blood draw syringes, usually paired with a fine needle."
    },
    "card_uses": {
      "primary_use": "Fine Needle Aspiration Cytology (FNAC)",
      "department": "Cytopathology",
      "tests": [
        "Aspiration of thyroid nodules, breast lumps, lymph nodes"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "The large barrel creates strong negative pressure (vacuum) to pull cells into the needle hub.",
        "Cells are found in the needle hub, not usually in the barrel."
      ]
    },
    "hints_identification": [
      "10 ml volume syringe",
      "Used for sampling superficial lumps",
      "Creates negative pressure for aspiration"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "syringe_10ml_fnac.png"
  },
  {
    "id": "formalin_bottle",
    "name": "Formalin Bottle (10% Buffered Formalin)",
    "category": "Histopathology",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Plastic or Glass wide-mouth container",
      "distinguishing_features": "Clear liquid with a strong, pungent, irritating odor.",
      "how_to_identify": "Container holding biopsy specimens floating in clear liquid."
    },
    "card_uses": {
      "primary_use": "Routine fixation of surgical pathology specimens",
      "department": "Histopathology"
    },
    "contents_additives": {
      "additive": "10% Neutral Buffered Formalin (NBF)",
      "mechanism": "Forms cross-links between proteins, preventing autolysis and putrefaction."
    },
    "clinical_notes": {
      "exam_tips": [
        "Volume of fixative should be 10-20 times the volume of the tissue.",
        "It takes about 1 mm/hour for formalin to penetrate tissue.",
        "Not used for electron microscopy (requires Glutaraldehyde)."
      ]
    },
    "hints_identification": [
      "Container with clear liquid",
      "Pungent smelling",
      "Used to preserve biopsy tissues"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "formalin_bottle.png"
  },
  {
    "id": "alcohol_bottle",
    "name": "Alcohol Bottle (70% / 95% Ethanol)",
    "category": "Histopathology",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Glass or Plastic bottle",
      "distinguishing_features": "Clear liquid, characteristic alcoholic odor.",
      "how_to_identify": "Labelled bottle containing ethanol or isopropyl alcohol."
    },
    "card_uses": {
      "primary_use": "Wet fixation in cytology and dehydration in histopathology",
      "tests": [
        "Pap smear wet fixation",
        "Tissue processing (dehydration steps)"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "95% ethanol is the standard fixative for Pap smears.",
        "In tissue processing, alcohol concentrations are gradually increased (70% -> 90% -> 100%) to remove water from tissues without causing severe shrinkage."
      ]
    },
    "hints_identification": [
      "Clear liquid with alcohol smell",
      "Used for Pap smear fixation",
      "Used to dehydrate tissues"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "alcohol_bottle.png"
  },
  {
    "id": "tissue_cassette",
    "name": "Tissue Cassette (Biopsy Cassette)",
    "category": "Histopathology",
    "categoryIcon": "\ud83d\udd2c",
    "card_identification": {
      "material": "Perforated Plastic",
      "distinguishing_features": "Small rectangular box with a hinged lid and tiny holes/slits. Has a slanted front edge for labeling.",
      "how_to_identify": "Looks like a tiny plastic cage for holding tissues."
    },
    "card_uses": {
      "primary_use": "Holding grossed tissue specimens during automated tissue processing",
      "department": "Histopathology"
    },
    "clinical_notes": {
      "exam_tips": [
        "The holes allow processing fluids (formalin, alcohol, xylene, wax) to pass through freely while safely containing the tissue.",
        "The slanted edge is used to write the biopsy number with a dark pencil (ink washes off in xylene)."
      ]
    },
    "hints_identification": [
      "Small plastic box with holes",
      "Slanted edge for writing",
      "Holds tissues during chemical processing"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "tissue_cassette.png"
  },
  {
    "id": "tissue_block",
    "name": "Tissue Block (Paraffin Block)",
    "category": "Histopathology",
    "categoryIcon": "\ud83d\udd2c",
    "card_identification": {
      "material": "Paraffin Wax + Tissue + Plastic Cassette base",
      "distinguishing_features": "A solid rectangular block of white/translucent wax with a piece of dark tissue embedded inside, mounted on a plastic cassette.",
      "how_to_identify": "A hard wax block with tissue trapped inside."
    },
    "card_uses": {
      "primary_use": "Provides a rigid matrix to allow ultra-thin sectioning of tissue on a microtome",
      "department": "Histopathology"
    },
    "clinical_notes": {
      "exam_tips": [
        "Paraffin wax has a melting point of 56-58\u00b0C.",
        "Blocks can be stored indefinitely at room temperature for future DNA/IHC analysis."
      ]
    },
    "hints_identification": [
      "Solid block of wax",
      "Has tissue embedded inside",
      "Mounted onto the microtome for cutting"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "tissue_block.png"
  },
  {
    "id": "l_mould",
    "name": "L Mould / Embedding Mould",
    "category": "Histopathology",
    "categoryIcon": "\ud83d\udd2c",
    "card_identification": {
      "material": "Brass or Stainless Steel",
      "distinguishing_features": "Two L-shaped metal pieces that rest on a flat metal plate.",
      "how_to_identify": "L-shaped heavy metal blocks (Leuckhart's L pieces)."
    },
    "card_uses": {
      "primary_use": "Forming the mold for embedding tissue in paraffin wax",
      "department": "Histopathology"
    },
    "clinical_notes": {
      "exam_tips": [
        "By sliding the two L pieces together, you can create a rectangular mold of any size to match the tissue.",
        "Inside of the mold is coated lightly with glycerin to prevent wax from sticking."
      ]
    },
    "hints_identification": [
      "Two heavy L-shaped metal pieces",
      "Adjustable to form a rectangle",
      "Used to cast liquid wax into a block"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "l_mould.png"
  },
  {
    "id": "bone_marrow_aspiration_needle",
    "name": "Bone Marrow Aspiration Needle (Salah/Klima)",
    "category": "Histopathology",
    "categoryIcon": "\ud83d\udc89",
    "card_identification": {
      "material": "Stainless Steel",
      "distinguishing_features": "Stout, thick needle with a stylet. Has an adjustable side guard (Salah has a lateral screw, Klima has a longitudinal guard).",
      "how_to_identify": "Thick short needle with a large handle and a movable metal guard."
    },
    "card_uses": {
      "primary_use": "Aspiration of liquid bone marrow for cytology",
      "tests": [
        "Diagnosis of Leukemia, Megaloblastic Anemia, ITP, Multiple Myeloma"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "The stylet prevents bone chips from blocking the lumen during insertion.",
        "The adjustable guard prevents accidental deep penetration into underlying organs (especially in sternal punctures).",
        "Common sites: PSIS, Sternum."
      ]
    },
    "hints_identification": [
      "Thick stout needle",
      "Has an adjustable depth guard",
      "Used to pierce the sternum or iliac crest"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "bone_marrow_aspiration_needle.png"
  },
  {
    "id": "lumbar_puncture_needle",
    "name": "Lumbar Puncture Needle (Spinal Needle)",
    "category": "Histopathology",
    "categoryIcon": "\ud83d\udc89",
    "card_identification": {
      "material": "Stainless Steel",
      "distinguishing_features": "Very long, thin needle with an inner tight-fitting stylet and a small plastic/metal hub.",
      "how_to_identify": "Unusually long and relatively thin needle with a stylet."
    },
    "card_uses": {
      "primary_use": "Tapping Cerebrospinal Fluid (CSF) from the subarachnoid space",
      "tests": [
        "Diagnosis of Meningitis, SAH",
        "Administration of spinal anesthesia or intrathecal chemo"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Inserted in the L3-L4 or L4-L5 intervertebral space (below the termination of the spinal cord).",
        "Contraindicated if patient has raised intracranial pressure (risk of brain herniation)."
      ]
    },
    "hints_identification": [
      "Very long, thin needle",
      "Contains a stylet",
      "Used for tapping CSF"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "https://upload.wikimedia.org/wikipedia/commons/9/90/Spinal_needle.jpg"
  },
  {
    "id": "vim_silverman_needle",
    "name": "Vim Silverman Liver Biopsy Needle",
    "category": "Histopathology",
    "categoryIcon": "\ud83d\udc89",
    "card_identification": {
      "material": "Stainless Steel",
      "distinguishing_features": "Has three parts: outer cannula, inner solid stylet, and an inner bifid (split) cutting needle with longitudinal grooves.",
      "how_to_identify": "Needle set where one of the inner pieces is split down the middle into two prongs."
    },
    "card_uses": {
      "primary_use": "Percutaneous Tru-Cut tissue biopsy of solid organs (mainly Liver, Kidney)",
      "department": "Histopathology"
    },
    "clinical_notes": {
      "exam_tips": [
        "The bifid needle traps a core of tissue within its groove.",
        "Strictly contraindicated if the patient has a bleeding diathesis or prolonged PT/APTT."
      ]
    },
    "hints_identification": [
      "Three-part needle set",
      "One piece is split into two prongs (bifid)",
      "Used for core tissue biopsies of the liver"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "vim_silverman_needle.png"
  },
  {
    "id": "coplin_jar",
    "name": "Coplin Jar",
    "category": "Histopathology",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Heavy Glass or Plastic",
      "distinguishing_features": "Rectangular or cylindrical jar with vertical grooves (slots) on the inside walls. Has a lid.",
      "how_to_identify": "Small heavy glass jar with internal slots to hold slides upright."
    },
    "card_uses": {
      "primary_use": "Staining, clearing, and hydrating multiple microscope slides simultaneously",
      "department": "Histopathology / Hematology"
    },
    "clinical_notes": {
      "exam_tips": [
        "Can typically hold 5-10 slides vertically.",
        "Saves reagents because only a small volume of stain is required to cover the vertical slides."
      ]
    },
    "hints_identification": [
      "Thick glass jar with a lid",
      "Has vertical slots on the inside",
      "Used for batch staining slides"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "coplin_jar.png"
  },
  {
    "id": "urinometer",
    "name": "Urinometer",
    "category": "Urine Analysis",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Glass",
      "distinguishing_features": "A float with a weighted bulb (mercury or lead shot) at the bottom and a graduated stem (1.000 to 1.060).",
      "how_to_identify": "Looks like a glass fishing bobber with a thermometer-like scale on the stem."
    },
    "card_uses": {
      "primary_use": "Measuring the Specific Gravity of urine",
      "department": "Clinical Pathology",
      "normal_values": {
        "Normal_Urine_SG": "1.010 - 1.025"
      }
    },
    "clinical_notes": {
      "exam_tips": [
        "Works on Archimedes' principle. The lower the specific gravity, the deeper the urinometer sinks.",
        "Fixed SG of 1.010 (Isosthenuria) indicates chronic renal failure.",
        "Requires temperature correction (+0.001 for every 3\u00b0C above calibration temp)."
      ]
    },
    "hints_identification": [
      "Glass float with a weighted bottom",
      "Graduated stem 1.000 to 1.060",
      "Floats in liquid to measure density"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "urinometer.svg"
  },
  {
    "id": "urine_dipstick",
    "name": "Uristicks / Urine Dipstick",
    "category": "Urine Analysis",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Plastic strip with chemical pads",
      "distinguishing_features": "Narrow plastic strip with multiple small, differently colored square reagent pads.",
      "how_to_identify": "A thin plastic strip with colorful tiny squares."
    },
    "card_uses": {
      "primary_use": "Rapid semi-quantitative chemical screening of urine",
      "tests": [
        "Glucose, Protein, Ketones, Blood, pH, Specific Gravity, Bilirubin, Urobilinogen, Nitrites, Leukocyte Esterase"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Dip completely but briefly. Read exactly at the times specified on the bottle (usually 30-120 seconds).",
        "Nitrite pad detects gram-negative UTI. Leukocyte esterase detects pyuria."
      ]
    },
    "hints_identification": [
      "Plastic strip with colorful pads",
      "Dipped in urine",
      "Rapid test for glucose/protein"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "urine_dipstick.svg"
  },
  {
    "id": "esbachs_albuminometer",
    "name": "Esbach's Albuminometer",
    "category": "Urine Analysis",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Thick glass",
      "distinguishing_features": "Thick glass tube with a rubber stopper. Marked with 'U' (Urine) near the middle, 'R' (Reagent) near the top, and graduations from 1-7 at the bottom.",
      "how_to_identify": "Glass tube with specific 'U' and 'R' markings."
    },
    "card_uses": {
      "primary_use": "Quantitative estimation of proteins (albumin) in urine",
      "tests": [
        "Esbach's Test for proteinuria"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Esbach's reagent contains Picric acid (precipitates protein) and Citric acid (maintains acidic pH).",
        "Urine is filled up to 'U', reagent up to 'R'. Allowed to stand for 24 hours.",
        "The reading indicates grams of protein per liter of urine."
      ]
    },
    "hints_identification": [
      "Glass tube with 'U' and 'R' marks",
      "Has a rubber stopper",
      "Used for 24-hour quantitative urine protein"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "esbachs_albuminometer.svg"
  },
  {
    "id": "centrifuge_tube",
    "name": "Centrifuge Tube (for urine sediment)",
    "category": "Urine Analysis",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Glass or Plastic",
      "distinguishing_features": "Tube with a conical/tapered bottom.",
      "how_to_identify": "Like a test tube, but the bottom is sharply pointed (conical) rather than perfectly round."
    },
    "card_uses": {
      "primary_use": "Centrifugation of fluids to concentrate cells and casts into a pellet",
      "tests": [
        "Urine microscopy (sediment examination)"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "The conical shape funnels all heavy particles (RBCs, WBCs, casts, crystals) into a compact button at the very tip.",
        "Always balance the centrifuge with a tube of equal volume opposite to it."
      ]
    },
    "hints_identification": [
      "Test tube with a conical bottom",
      "Used in a spinning machine",
      "Concentrates urine sediment"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "centrifuge_tube.svg"
  },
  {
    "id": "leishmans_stain",
    "name": "Leishman's Stain Bottle",
    "category": "General Lab Supplies",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Dark amber glass bottle",
      "distinguishing_features": "Dark bottle containing a dark blue/purple alcoholic solution.",
      "how_to_identify": "Stain bottle labeled 'Leishman's Stain'."
    },
    "card_uses": {
      "primary_use": "Staining peripheral blood smears and bone marrow smears",
      "tests": [
        "Differential Leukocyte Count (DLC)",
        "Malaria parasite detection"
      ]
    },
    "contents_additives": {
      "additive": "Eosin, Methylene Blue, Methanol",
      "mechanism": "Eosin is acidic (stains basic components pink/red like RBCs, eosinophil granules). Methylene blue is basic (stains acidic components blue/purple like DNA/RNA)."
    },
    "clinical_notes": {
      "exam_tips": [
        "Methanol acts as the fixative, so prior fixation of the smear is not required.",
        "Must be diluted with buffered water (pH 6.8) to ionize the dyes and induce staining."
      ]
    },
    "hints_identification": [
      "Amber bottle",
      "Romanowsky stain family",
      "Stains blood smears for DLC"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "leishmans_stain.svg"
  },
  {
    "id": "giemsa_stain",
    "name": "Giemsa Stain Bottle",
    "category": "General Lab Supplies",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Dark glass or plastic bottle",
      "distinguishing_features": "Contains a dark dye solution.",
      "how_to_identify": "Labelled bottle containing Giemsa."
    },
    "card_uses": {
      "primary_use": "Staining thick blood smears, bone marrow, and identifying specific pathogens",
      "tests": [
        "Thick smear for Malaria",
        "Leishmania (LD bodies)",
        "Chlamydia, Rickettsia"
      ]
    },
    "contents_additives": {
      "additive": "Eosin, Methylene Blue, Azure B",
      "mechanism": "Classic Romanowsky stain."
    },
    "clinical_notes": {
      "exam_tips": [
        "Unlike Leishman, Giemsa requires prior fixation of thin smears with methanol (it contains glycerol, not pure methanol).",
        "For thick smears (malaria), do NOT fix; the aqueous stain dehemoglobinizes the RBCs automatically."
      ]
    },
    "hints_identification": [
      "Romanowsky stain variation",
      "Requires prior fixation for thin smears",
      "Gold standard for malaria thick smears"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "giemsa_stain.svg"
  },
  {
    "id": "gram_stain_reagents",
    "name": "Crystal Violet / Gram Stain Reagents",
    "category": "General Lab Supplies",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Set of 4 dropper bottles",
      "distinguishing_features": "Usually a rack containing 4 bottles: Purple (Crystal Violet), Brown (Iodine), Clear (Decolorizer), Red (Safranin/Carbol Fuchsin).",
      "how_to_identify": "Kit of 4 specific staining bottles used in bacteriology."
    },
    "card_uses": {
      "primary_use": "Differentiating bacteria into Gram-positive and Gram-negative based on cell wall structure",
      "department": "Microbiology"
    },
    "clinical_notes": {
      "mnemonics": [
        "VIAS: Violet (Primary), Iodine (Mordant), Alcohol (Decolorizer), Safranin (Counterstain)."
      ],
      "exam_tips": [
        "Gram-positive bacteria have thick peptidoglycan and retain Crystal Violet (appear Purple).",
        "Gram-negative bacteria have a lipid outer membrane, lose the primary dye, and take up Safranin (appear Pink)."
      ]
    },
    "hints_identification": [
      "Four-bottle staining kit",
      "Primary stain is purple",
      "Differentiates bacteria by cell wall"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "gram_stain_reagents.svg"
  },
  {
    "id": "haematocrit_capillary",
    "name": "Haematocrit Capillary Tubes",
    "category": "General Lab Supplies",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Thin fragile glass",
      "dimensions": "75 mm long, 1 mm internal diameter",
      "distinguishing_features": "Extremely thin glass tubes. Have a red ring (heparinized) or blue ring (plain).",
      "how_to_identify": "Looks like thin glass pasta/straws."
    },
    "card_uses": {
      "primary_use": "Microhematocrit method for determining Packed Cell Volume (PCV)",
      "tests": [
        "PCV estimation in pediatrics/neonates"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Red ring tubes contain heparin and are used directly for finger prick capillary blood.",
        "Blue ring tubes are plain and are used when blood is already collected in an EDTA vial.",
        "Filled by capillary action up to 3/4th length, sealed with modeling clay."
      ]
    },
    "hints_identification": [
      "Extremely thin glass tubes",
      "Color-coded rings (Red/Blue)",
      "Used for micro-PCV"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "haematocrit_capillary.svg"
  },
  {
    "id": "microhaematocrit_centrifuge",
    "name": "Microhaematocrit Centrifuge",
    "category": "General Lab Supplies",
    "categoryIcon": "\u2699\ufe0f",
    "card_identification": {
      "material": "Metal/Plastic heavy equipment",
      "distinguishing_features": "Small, flat, high-speed centrifuge with a unique flat rotor plate that holds capillary tubes horizontally.",
      "how_to_identify": "A tabletop centrifuge with a specialized flat spinning disc marked with numbers 1-24."
    },
    "card_uses": {
      "primary_use": "Spinning capillary tubes to separate plasma from RBCs for PCV",
      "tests": [
        "Microhematocrit PCV"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Spins at very high speed (10,000 to 12,000 RPM) for 5 minutes.",
        "The clay-sealed end must point OUTWARDS against the rubber gasket to prevent blood from flying out due to centrifugal force."
      ]
    },
    "hints_identification": [
      "Tabletop spinning machine",
      "Rotor holds tubes horizontally",
      "Spins at 12,000 RPM"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "microhaematocrit_centrifuge.svg"
  },
  {
    "id": "tourniquet",
    "name": "Tourniquet",
    "category": "General Lab Supplies",
    "categoryIcon": "\ud83e\ude78",
    "card_identification": {
      "material": "Elastic rubber or fabric with velcro/buckle",
      "distinguishing_features": "A stretchy band, often blue or brightly colored, with a quick-release plastic clasp.",
      "how_to_identify": "Stretchy strap with a buckle."
    },
    "card_uses": {
      "primary_use": "Occluding venous return to engorge veins for venipuncture",
      "department": "Phlebotomy"
    },
    "clinical_notes": {
      "exam_tips": [
        "Apply 3-4 inches above the venipuncture site.",
        "Do not leave on for more than 1 minute to prevent hemoconcentration (which falsely elevates RBC count, proteins, and potassium)."
      ]
    },
    "hints_identification": [
      "Elastic band",
      "Tied around the arm",
      "Makes veins pop out"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "tourniquet.svg"
  },
  {
    "id": "spirit_lamp",
    "name": "Spirit Lamp / Bunsen Burner",
    "category": "General Lab Supplies",
    "categoryIcon": "\ud83d\udd25",
    "card_identification": {
      "material": "Glass base, cotton wick, metal cap / Metal burner",
      "distinguishing_features": "A glass vessel containing alcohol with a wick protruding from the top.",
      "how_to_identify": "A lamp producing a small open flame."
    },
    "card_uses": {
      "primary_use": "Heat fixation of bacterial smears and sterilization of inoculation loops",
      "tests": [
        "Gram Stain preparation",
        "ZN Stain (heating Carbol Fuchsin)"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Pass the completely air-dried slide quickly through the flame 2-3 times. Do not overheat (you should be able to touch the back of the slide to the back of your hand).",
        "Overheating alters bacterial morphology."
      ]
    },
    "hints_identification": [
      "Glass bottle with a wick",
      "Produces an open flame",
      "Used to heat-fix bacteria"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "spirit_lamp.svg"
  },
  {
    "id": "measuring_cylinder",
    "name": "Measuring Cylinder (graduated)",
    "category": "General Lab Supplies",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Glass or Plastic",
      "distinguishing_features": "Tall, narrow cylinder with volume graduations along its length. Has a pouring lip and a wide base.",
      "how_to_identify": "Tall graduated tube on a flat stand."
    },
    "card_uses": {
      "primary_use": "Measuring volumes of liquids or preparing solutions",
      "department": "All labs"
    },
    "clinical_notes": {
      "exam_tips": [
        "Always read the volume at eye level at the bottom of the meniscus for clear liquids (and top of meniscus for opaque liquids like mercury).",
        "Less accurate than a volumetric flask or pipette."
      ]
    },
    "hints_identification": [
      "Tall glass cylinder",
      "Has volume markings",
      "Used for measuring liquid volumes"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "measuring_cylinder.svg"
  },
  {
    "id": "pasteur_pipette",
    "name": "Pipette (Pasteur / graduated)",
    "category": "General Lab Supplies",
    "categoryIcon": "\ud83e\uddea",
    "card_identification": {
      "material": "Glass or LDPE Plastic",
      "distinguishing_features": "Thin tube tapering to a very narrow point. May have an integrated plastic bulb (dropper) or require a separate rubber bulb.",
      "how_to_identify": "A standard medical dropper."
    },
    "card_uses": {
      "primary_use": "Transferring small, unmeasured or semi-measured quantities of liquids",
      "tests": [
        "Adding serum to test tubes",
        "Loading a Neubauer chamber"
      ]
    },
    "clinical_notes": {
      "exam_tips": [
        "Plastic disposable transfer pipettes are commonly used to prevent cross-contamination.",
        "Not used for highly accurate volumetric measurements."
      ]
    },
    "hints_identification": [
      "Squeezable bulb on top",
      "Tapered fine tip",
      "Used to transfer drops of liquid"
    ],
    "robbins_verified": true,
    "image_lab": null,
    "image_ref": "pasteur_pipette.svg"
  },
  {
    "id": "needle_14g_orange",
    "name": "14G Needle (Orange)",
    "category": "Needles & Syringes",
    "categoryIcon": "\ud83d\udc89",
    "image_ref": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Peripheral_venous_catheter_gauge_sizes.jpg/800px-Peripheral_venous_catheter_gauge_sizes.jpg",
    "card_identification": {
      "color_coding": "Orange Hub",
      "dimensions": "Outer Diameter: 2.0 mm",
      "how_to_identify": "Thickest gauge, easily identified by the bright Orange hub."
    },
    "card_uses": {
      "primary_use": "Rapid fluid resuscitation, massive trauma cases",
      "clinical_notes": "Requires a large, sturdy vein. Used when massive volumes need to be infused extremely rapidly."
    }
  },
  {
    "id": "needle_16g_grey",
    "name": "16G Needle (Grey)",
    "category": "Needles & Syringes",
    "categoryIcon": "\ud83d\udc89",
    "image_ref": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Peripheral_venous_catheter_gauge_sizes.jpg/800px-Peripheral_venous_catheter_gauge_sizes.jpg",
    "card_identification": {
      "color_coding": "Grey Hub",
      "dimensions": "Outer Diameter: 1.7 mm",
      "how_to_identify": "Large gauge with a Grey hub."
    },
    "card_uses": {
      "primary_use": "Major surgery, rapid blood transfusion",
      "clinical_notes": "Ideal for infusing thick fluids like blood products efficiently."
    }
  },
  {
    "id": "needle_18g_green",
    "name": "18G Needle (Green)",
    "category": "Needles & Syringes",
    "categoryIcon": "\ud83d\udc89",
    "image_ref": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Peripheral_venous_catheter_gauge_sizes.jpg/800px-Peripheral_venous_catheter_gauge_sizes.jpg",
    "card_identification": {
      "color_coding": "Green Hub",
      "dimensions": "Outer Diameter: 1.2 mm",
      "how_to_identify": "Standard large bore with a Green hub."
    },
    "card_uses": {
      "primary_use": "Blood donation, large-volume IV fluids",
      "clinical_notes": "Standard size for blood donation centers."
    }
  },
  {
    "id": "needle_20g_pink",
    "name": "20G Needle (Pink)",
    "category": "Needles & Syringes",
    "categoryIcon": "\ud83d\udc89",
    "image_ref": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Peripheral_venous_catheter_gauge_sizes.jpg/800px-Peripheral_venous_catheter_gauge_sizes.jpg",
    "card_identification": {
      "color_coding": "Pink Hub",
      "dimensions": "Outer Diameter: 1.1 mm",
      "how_to_identify": "Standard adult bore with a Pink hub."
    },
    "card_uses": {
      "primary_use": "Routine IV medication, regular fluid infusion",
      "clinical_notes": "The most common size used for routine IV access in adult patients."
    }
  },
  {
    "id": "needle_22g_blue",
    "name": "22G Needle (Blue)",
    "category": "Needles & Syringes",
    "categoryIcon": "\ud83d\udc89",
    "image_ref": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Peripheral_venous_catheter_gauge_sizes.jpg/800px-Peripheral_venous_catheter_gauge_sizes.jpg",
    "card_identification": {
      "color_coding": "Blue Hub",
      "dimensions": "Outer Diameter: 0.9 mm",
      "how_to_identify": "Small adult/pediatric bore with a Blue hub."
    },
    "card_uses": {
      "primary_use": "Pediatric patients, elderly adults with fragile veins",
      "clinical_notes": "Slower infusion rate but causes less pain and trauma to the vein."
    }
  },
  {
    "id": "needle_24g_yellow",
    "name": "24G Needle (Yellow)",
    "category": "Needles & Syringes",
    "categoryIcon": "\ud83d\udc89",
    "image_ref": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Peripheral_venous_catheter_gauge_sizes.jpg/800px-Peripheral_venous_catheter_gauge_sizes.jpg",
    "card_identification": {
      "color_coding": "Yellow Hub",
      "dimensions": "Outer Diameter: 0.7 mm",
      "how_to_identify": "Very small bore with a Yellow hub."
    },
    "card_uses": {
      "primary_use": "Neonates, infants, very fragile or small veins",
      "clinical_notes": "Used when larger gauges are impossible to insert. Flow rate is very slow."
    }
  },
  {
    "id": "needle_26g_violet",
    "name": "26G Needle (Violet)",
    "category": "Needles & Syringes",
    "categoryIcon": "\ud83d\udc89",
    "image_ref": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Peripheral_venous_catheter_gauge_sizes.jpg/800px-Peripheral_venous_catheter_gauge_sizes.jpg",
    "card_identification": {
      "color_coding": "Violet / Purple Hub",
      "dimensions": "Outer Diameter: 0.45 mm",
      "how_to_identify": "Extremely fine needle with a Violet hub."
    },
    "card_uses": {
      "primary_use": "Intra-dermal injections, extremely small veins",
      "clinical_notes": "Often used for localized anesthetic injections or TB testing (Mantoux)."
    }
  }
];


window.FACT_CARDS = [
  {
    "id": "fact_001",
    "deck": "facts",
    "section": "Vacutainer Tubes",
    "section_icon": "\ud83e\uddea",
    "question": "What is the order of draw for vacutainer tubes?",
    "answer": "Sterile \u2192 Blue \u2192 Red \u2192 Green \u2192 Lavender \u2192 Gray",
    "tip": "Mnemonic: 'Be Loving Respectful Gracious Lighthearted Gentle'",
    "explanation": "This sequence prevents additive carryover between tubes \u2014 e.g., EDTA from the purple tube contaminating a coagulation sample in the blue tube, falsely prolonging PT/APTT."
  },
  {
    "id": "fact_002",
    "deck": "facts",
    "section": "Vacutainer Tubes",
    "section_icon": "\ud83e\uddea",
    "question": "Why is the blue-top tube ratio of citrate:blood exactly 1:9?",
    "answer": "To achieve optimal anticoagulation without diluting clotting factors excessively",
    "tip": "\"9 parts blood, 1 part citrate \u2014 remember 9:1 like a cricket score\"",
    "explanation": "Wrong ratio gives false PT/APTT; underfilling the tube is the most common pre-analytical error in coagulation studies"
  },
  {
    "id": "fact_003",
    "deck": "facts",
    "section": "Vacutainer Tubes",
    "section_icon": "\ud83e\uddea",
    "question": "Which tube is used for blood culture and why?",
    "answer": "Yellow-top (SPS + ACD) \u2014 SPS inhibits complement, phagocytes, and certain antibiotics; stabilizes bacterial growth",
    "tip": "\"Yellow = yeast and bugs grow here\"",
    "explanation": "SPS prevents bacterial killing so organisms can be cultured; ACD preserves cell viability for HLA typing"
  },
  {
    "id": "fact_004",
    "deck": "facts",
    "section": "Vacutainer Tubes",
    "section_icon": "\ud83e\uddea",
    "question": "Why can't heparin (green) tube be used for TLC?",
    "answer": "Heparin causes WBC clumping, giving falsely low TLC",
    "tip": "\"Heparin hugs WBCs together \u2014 useless for counting\"",
    "explanation": "EDTA (purple) is the correct tube for CBC because it prevents clumping without affecting cell morphology"
  },
  {
    "id": "fact_005",
    "deck": "facts",
    "section": "Vacutainer Tubes",
    "section_icon": "\ud83e\uddea",
    "question": "What does sodium fluoride in the gray tube do?",
    "answer": "Inhibits enolase enzyme in glycolysis, preventing glucose breakdown in the sample",
    "tip": "\"Fluoride freezes glucose \u2014 like fluoride in toothpaste stops decay\"",
    "explanation": "Without fluoride, RBCs in the sample consume glucose at ~7 mg/dL/hr \u2014 a delay of even 30 min can give falsely low glucose"
  },
  {
    "id": "fact_006",
    "deck": "facts",
    "section": "Vacutainer Tubes",
    "section_icon": "\ud83e\uddea",
    "question": "What is the difference between serum and plasma?",
    "answer": "Plasma = anticoagulated blood after centrifugation (contains clotting factors); Serum = clotted blood supernatant (no clotting factors)",
    "tip": "\"Plasma has Plus (clotting factors); Serum has Subtracted them\"",
    "explanation": "Serum is used for biochemistry (LFT, KFT); plasma for coagulation studies \u2014 mixing them up invalidates results"
  },
  {
    "id": "fact_007",
    "deck": "facts",
    "section": "Vacutainer Tubes",
    "section_icon": "\ud83e\uddea",
    "question": "Which tube is used for ESR by Westergren method and what dilution?",
    "answer": "Blue-top (sodium citrate); dilution ratio = citrate:blood = 1:4",
    "tip": "\"1:4 for ESR, 1:9 for coagulation \u2014 ESR needs less citrate\"",
    "explanation": "Westergren uses a more dilute sample for a longer column; coagulation needs precise 1:9 to not dilute clotting factors"
  },
  {
    "id": "fact_008",
    "deck": "facts",
    "section": "Vacutainer Tubes",
    "section_icon": "\ud83e\uddea",
    "question": "What are the uses of the pink-top tube (K\u2082EDTA)?",
    "answer": "Blood bank: blood grouping, Rh typing, cross-matching, Coombs test",
    "tip": "\"Pink for the Blood Bank \u2014 transfusion safety checks\"",
    "explanation": "Uses K\u2082EDTA specifically because it gives better cell preservation for immunohematology; prevents non-specific agglutination"
  },
  {
    "id": "fact_009",
    "deck": "facts",
    "section": "Lancets & Blood Collection",
    "section_icon": "\ud83d\udc89",
    "question": "Why is the lateral side of the middle or ring finger preferred for lancet prick?",
    "answer": "Less innervated (less pain), less callus formation, less used for motor tasks",
    "tip": "\"Ring finger = least rings of pain\"",
    "explanation": "Thumb/index avoided (motor-critical); little finger avoided (more pain, thinner skin)"
  },
  {
    "id": "fact_010",
    "deck": "facts",
    "section": "Lancets & Blood Collection",
    "section_icon": "\ud83d\udc89",
    "question": "Why is the heel used in infants instead of the finger?",
    "answer": "Infant fingers are too small for adequate sampling; heel has more capillary-rich tissue",
    "tip": "\"Heel for babies \u2014 more blood, less scream\"",
    "explanation": "Finger prick in neonates risks bone injury; heel pad has sufficient capillary density for sampling"
  },
  {
    "id": "fact_011",
    "deck": "facts",
    "section": "Lancets & Blood Collection",
    "section_icon": "\ud83d\udc89",
    "question": "What tests use capillary blood from a lancet prick?",
    "answer": "Blood sugar, Hb estimation, neonatal screening, blood grouping, BT and CT",
    "tip": "\"BT CT Sugar Hb Group \u2014 bedside basics via lancet\"",
    "explanation": "These are point-of-care tests requiring only small volumes; venipuncture would be disproportionate"
  },
  {
    "id": "fact_012",
    "deck": "facts",
    "section": "Lancets & Blood Collection",
    "section_icon": "\ud83d\udc89",
    "question": "What is the difference between bleeding time (BT) and clotting time (CT)?",
    "answer": "BT tests platelet function (primary hemostasis, normal 1\u20136 min); CT tests coagulation cascade (secondary hemostasis, normal 4\u20138 min)",
    "tip": "\"BT = Blood stops Bleeding; CT = Clot forming Time\"",
    "explanation": "BT prolonged in thrombocytopenia/VWD; CT prolonged in hemophilia/anticoagulant therapy"
  },
  {
    "id": "fact_013",
    "deck": "facts",
    "section": "Lancets & Blood Collection",
    "section_icon": "\ud83d\udc89",
    "question": "Why must lancets be single-use?",
    "answer": "Prevents cross-contamination and transmission of blood-borne pathogens (HIV, HBV, HCV)",
    "tip": "\"One prick, one lancet \u2014 no shortcuts in infection control\"",
    "explanation": "Reused lancets cause needlestick infections; single-use is mandatory per WHO guidelines"
  },
  {
    "id": "fact_014",
    "deck": "facts",
    "section": "ESR Methods",
    "section_icon": "\ud83e\ude78",
    "question": "What is the ICSH recommended method for ESR and why?",
    "answer": "Westergren method \u2014 longer column (200 mm) gives more accurate reading, especially at high ESR values",
    "tip": "\"Westergren = World standard (ICSH)\"",
    "explanation": "Wintrobe underestimates high ESR values because its shorter column (110 mm) 'fills up'; Westergren avoids this ceiling effect"
  },
  {
    "id": "fact_015",
    "deck": "facts",
    "section": "ESR Methods",
    "section_icon": "\ud83e\ude78",
    "question": "How does Wintrobe differ from Westergren in reading direction?",
    "answer": "Wintrobe reads from the bottom upward; Westergren reads from the top downward",
    "tip": "\"Wintrobe goes up from zero at bottom; Westergren starts at zero at top\"",
    "explanation": "Knowing reading direction is a common viva question; confusing it means reporting wrong ESR values"
  },
  {
    "id": "fact_016",
    "deck": "facts",
    "section": "ESR Methods",
    "section_icon": "\ud83e\ude78",
    "question": "What are the normal ESR values (Wintrobe method)?",
    "answer": "Male: \u226410 mm/hr; Female: \u226415 mm/hr",
    "tip": "\"10 for him, 15 for her\"",
    "explanation": "Women have higher ESR due to higher fibrinogen and lower hematocrit; pregnancy further raises it"
  },
  {
    "id": "fact_017",
    "deck": "facts",
    "section": "ESR Methods",
    "section_icon": "\ud83e\ude78",
    "question": "Name 3 conditions that increase ESR",
    "answer": "Malignancy, Chronic inflammation (TB, RA, SLE), Pregnancy/Anemia",
    "tip": "\"MIP: Malignancy, Inflammation, Pregnancy\"",
    "explanation": "Increased plasma proteins (fibrinogen, globulins) reduce the negative charge of RBCs causing rouleaux formation and faster settling"
  },
  {
    "id": "fact_018",
    "deck": "facts",
    "section": "ESR Methods",
    "section_icon": "\ud83e\ude78",
    "question": "Name 3 conditions that decrease ESR",
    "answer": "Polycythemia, Sickle cell disease, Leukemia",
    "tip": "\"PSL: Polycythemia, Sickle, Leukemia\"",
    "explanation": "Polycythemia increases RBC mass preventing settling; sickle cells cannot form rouleaux; leukemia cells interfere with stacking"
  },
  {
    "id": "fact_019",
    "deck": "facts",
    "section": "ESR Methods",
    "section_icon": "\ud83e\ude78",
    "question": "What anticoagulant is used with the Wintrobe tube and why?",
    "answer": "EDTA (from purple-top tube); chelates calcium to prevent clotting without affecting RBC size",
    "tip": "\"EDTA for Wintrobe \u2014 already in your CBC tube\"",
    "explanation": "Heparin cannot be used (alters RBC charge); citrate is used for Westergren because dilution is part of that method"
  },
  {
    "id": "fact_020",
    "deck": "facts",
    "section": "Bone Marrow & Biopsy Needles",
    "section_icon": "\ud83e\uddb4",
    "question": "What is the most common site for bone marrow aspiration in adults?",
    "answer": "Posterior Superior Iliac Spine (PSIS)",
    "tip": "\"PSIS = Posterior Superior Iliac Spine \u2014 the safest spot\"",
    "explanation": "PSIS is preferred because it has a large marrow cavity, is away from vital structures, and patient can lie prone comfortably"
  },
  {
    "id": "fact_021",
    "deck": "facts",
    "section": "Bone Marrow & Biopsy Needles",
    "section_icon": "\ud83e\uddb4",
    "question": "What is \"dry tap\" and name 3 causes",
    "answer": "Failure to aspirate bone marrow; Causes: Aplastic anemia, Myelofibrosis, Faulty technique, Acute leukemia (packed marrow)",
    "tip": "\"Dry tap = Drastic pathology \u2014 never ignore it\"",
    "explanation": "Dry tap is clinically significant; myelofibrosis replaces marrow with fibrosis; packed marrow in AML leaves no liquid marrow"
  },
  {
    "id": "fact_022",
    "deck": "facts",
    "section": "Bone Marrow & Biopsy Needles",
    "section_icon": "\ud83e\uddb4",
    "question": "What is the difference between bone marrow aspiration and trephine biopsy?",
    "answer": "Aspiration = cytological (cells); Trephine = histological (tissue architecture); Trephine done when aspiration is dry",
    "tip": "\"Aspiration = A (cells); Trephine = T (tissue structure)\"",
    "explanation": "Architecture is needed for myelofibrosis diagnosis (where fibrosis replaces marrow); aspiration alone can't show this"
  },
  {
    "id": "fact_023",
    "deck": "facts",
    "section": "Bone Marrow & Biopsy Needles",
    "section_icon": "\ud83e\uddb4",
    "question": "What are the contraindications for Vim Silverman liver biopsy?",
    "answer": "Bleeding diathesis, Hemangioma, Hydatid cyst, Severe ascites",
    "tip": "\"4 H's + bleeding: Hemangiona, Hydatid, Hemostasis, Heavy ascites\"",
    "explanation": "Puncturing a hemangioma causes massive hemorrhage; hydatid cyst rupture causes anaphylaxis; ascites dilutes the sample"
  },
  {
    "id": "fact_024",
    "deck": "facts",
    "section": "Bone Marrow & Biopsy Needles",
    "section_icon": "\ud83e\uddb4",
    "question": "What is the site for liver biopsy using Vim Silverman needle?",
    "answer": "9th\u201310th intercostal space in the midaxillary line",
    "tip": "\"9-10 ICS midaxillary \u2014 remember 9+10=19, mid of the line\"",
    "explanation": "This avoids the lung (above 9th ICS) and bowel; the liver is most accessible here during expiration"
  },
  {
    "id": "fact_025",
    "deck": "facts",
    "section": "Bone Marrow & Biopsy Needles",
    "section_icon": "\ud83e\uddb4",
    "question": "What are the components of the Vim Silverman needle and their functions?",
    "answer": "Bifid needle (cuts and holds core of tissue), Trocar/Stylet (penetrates tissue), Cannula (hollow outer tube)",
    "tip": "\"BTC: Bifid cuts, Trocar tracks, Cannula carries\"",
    "explanation": "The bifid tip has a groove that traps a core of liver tissue; withdrawal with rotation shears off the core for histology"
  },
  {
    "id": "fact_026",
    "deck": "facts",
    "section": "Urine Examination",
    "section_icon": "\ud83e\uddeb",
    "question": "Why is the first morning urine preferred for routine urinalysis?",
    "answer": "Most concentrated and acidic \u2014 best preserves casts, cells, and other formed elements",
    "tip": "\"First catch of the day = most concentrated haul\"",
    "explanation": "Casts dissolve in dilute/alkaline urine; overnight concentration also increases detection of abnormal proteins"
  },
  {
    "id": "fact_027",
    "deck": "facts",
    "section": "Urine Examination",
    "section_icon": "\ud83e\uddeb",
    "question": "Which preservative causes a false positive for sugar in urine?",
    "answer": "Formalin",
    "tip": "\"Formalin Fools sugar tests \u2014 don't use it if testing glucose\"",
    "explanation": "Formalin is a reducing agent that interferes with Benedict's test, giving a false positive for reducing sugars"
  },
  {
    "id": "fact_028",
    "deck": "facts",
    "section": "Urine Examination",
    "section_icon": "\ud83e\uddeb",
    "question": "What does Hay's test detect and what is a positive result?",
    "answer": "Detects bile salts in urine; positive = sulphur powder sinks (seen in obstructive jaundice)",
    "tip": "\"Bile salts = surface tension drops = sulphur Sinks\"",
    "explanation": "Bile salts lower surface tension of urine; normally sulfur powder floats \u2014 it sinks only when bile salts are present"
  },
  {
    "id": "fact_029",
    "deck": "facts",
    "section": "Urine Examination",
    "section_icon": "\ud83e\uddeb",
    "question": "What is the difference between bilirubinuria and urobilinogenuria in jaundice types?",
    "answer": "Obstructive: bilirubin \u2191, urobilinogen absent; Hemolytic: bilirubin absent, urobilinogen \u2191\u2191; Hepatocellular: both \u2191",
    "tip": "\"Obstruction Obstructs urobilinogen; Hemolysis Hikes urobilinogen\"",
    "explanation": "In obstruction, bile can't reach gut so no urobilinogen forms; in hemolysis, massive bilirubin \u2192 more urobilinogen"
  },
  {
    "id": "fact_030",
    "deck": "facts",
    "section": "Urine Examination",
    "section_icon": "\ud83e\uddeb",
    "question": "What is the Tamm-Horsfall protein and why is it significant?",
    "answer": "Glycoprotein secreted by thick ascending limb of loop of Henle; forms the matrix of all urinary casts",
    "tip": "\"Tamm-Horsfall = cast scaffold protein\"",
    "explanation": "Without Tamm-Horsfall, casts cannot form; its presence explains why all casts (even RBC, WBC casts) share the same tubular shape"
  },
  {
    "id": "fact_031",
    "deck": "facts",
    "section": "Urine Examination",
    "section_icon": "\ud83e\uddeb",
    "question": "What are the normal specific gravity ranges and what does a fixed SG of 1.010 indicate?",
    "answer": "Normal: 1.010\u20131.025; Fixed at 1.010 = isosthenuria, indicates chronic nephritis (tubules can't concentrate or dilute)",
    "tip": "\"1.010 fixed = tubules stuck = chronic damage\"",
    "explanation": "Isosthenuria means the tubules have lost concentrating ability; the SG equals that of the glomerular filtrate \u2014 a sign of advanced CKD"
  },
  {
    "id": "fact_032",
    "deck": "facts",
    "section": "Urine Examination",
    "section_icon": "\ud83e\uddeb",
    "question": "Name 3 types of casts and their clinical significance",
    "answer": "Hyaline (normal/dehydration), RBC cast (glomerulonephritis), WBC cast (pyelonephritis/interstitial nephritis), Granular cast (CKD), Waxy cast (severe CKD)",
    "tip": "\"RBC = Renal Biopsy Cue (glomerulonephritis); WBC = Where's the Bacteria (pyelonephritis)\"",
    "explanation": "RBC casts indicate glomerular damage allowing RBCs into tubules; WBC casts = inflammatory cells in tubules from infection"
  },
  {
    "id": "fact_033",
    "deck": "facts",
    "section": "Urine Examination",
    "section_icon": "\ud83e\uddeb",
    "question": "What is the Benedict's test and what does it detect?",
    "answer": "Cupric sulfate reduced to cuprous oxide in presence of reducing sugars; detects glucose, fructose, lactose, galactose",
    "tip": "\"Benedict's = Blue to Brick-red = Blood sugar (and more)\"",
    "explanation": "Benedict's is non-specific for glucose \u2014 it detects all reducing sugars; reagent strip (glucose oxidase) is specific for glucose only"
  },
  {
    "id": "fact_034",
    "deck": "facts",
    "section": "Semen Analysis",
    "section_icon": "\ud83d\udd2c",
    "question": "What is the normal sperm count and what is oligospermia?",
    "answer": "Normal: >60 million/mL; Oligospermia: <20 million/mL",
    "tip": "\"60 million = full; 20 million = oligo (few)\"",
    "explanation": "WHO updated thresholds differ slightly, but MUHS uses these values; oligospermia is the most common cause of male infertility"
  },
  {
    "id": "fact_035",
    "deck": "facts",
    "section": "Semen Analysis",
    "section_icon": "\ud83d\udd2c",
    "question": "What is the formula for sperm count using the Neubauer chamber?",
    "answer": "Count = n \u00d7 10 \u00d7 10 \u00d7 1000/mL = n \u00d7 1 lakh/mL (where n = sperm in 4 squares)",
    "tip": "\"n \u00d7 1 lakh \u2014 multiply n by a lakh and you're done\"",
    "explanation": "10\u00d7 for dilution, 10\u00d7 for depth factor (0.1mm), 1000\u00d7 to convert \u00b5L to mL; chamber depth is 0.1mm, each square is 1mm\u00b2"
  },
  {
    "id": "fact_036",
    "deck": "facts",
    "section": "Semen Analysis",
    "section_icon": "\ud83d\udd2c",
    "question": "What stain is used to assess sperm viability and what does it show?",
    "answer": "Eosin Y + Nigrosin; dead sperm heads stain red (dye penetrates damaged membrane), live sperm remain white",
    "tip": "\"Dead = Red; Live = White \u2014 traffic light stain\"",
    "explanation": "Viable sperm maintain membrane integrity excluding eosin; this test is done when motility <50% to confirm the sperm are dead not just non-motile"
  },
  {
    "id": "fact_037",
    "deck": "facts",
    "section": "Semen Analysis",
    "section_icon": "\ud83d\udd2c",
    "question": "What does the fructose test in semen analysis assess?",
    "answer": "Seminal vesicle function; normal: 150\u2013600 mg/dL; absent in androgen deficiency or ejaculatory duct obstruction",
    "tip": "\"Fructose = Fuel for sperm from vesicles\"",
    "explanation": "Fructose is produced by seminal vesicles, not testes; its absence with azoospermia suggests ductal obstruction rather than testicular failure"
  },
  {
    "id": "fact_038",
    "deck": "facts",
    "section": "Semen Analysis",
    "section_icon": "\ud83d\udd2c",
    "question": "What is the duration of sexual abstinence required before semen collection?",
    "answer": "3\u20135 days",
    "tip": "\"3-5 days rest \u2014 not too fresh, not too stale\"",
    "explanation": "<3 days: sample too fresh, lower volume and count; >5 days: too many dead sperm and increased morphological abnormalities"
  },
  {
    "id": "fact_039",
    "deck": "facts",
    "section": "CSF Examination",
    "section_icon": "\ud83d\udca7",
    "question": "What is the site of lumbar puncture and why?",
    "answer": "L3\u2013L4 or L4\u2013L5 intervertebral space; spinal cord ends at L1\u2013L2 (conus medullaris), so puncture below is safe",
    "tip": "\"L3-L4: Lower than L2 to Live safely\"",
    "explanation": "Puncturing above L2 risks spinal cord injury; cauda equina fibers at L3\u2013L4 move away from needle rather than being pierced"
  },
  {
    "id": "fact_040",
    "deck": "facts",
    "section": "CSF Examination",
    "section_icon": "\ud83d\udca7",
    "question": "What does xanthochromia in CSF indicate?",
    "answer": "Yellow discoloration of CSF due to presence of bilirubin; indicates subarachnoid hemorrhage (SAH) >2 hours old",
    "tip": "\"Xantho = Yellow = old blood = SAH\"",
    "explanation": "Differentiates SAH from traumatic tap: in traumatic tap blood clears in successive tubes; in SAH all tubes are uniformly xanthochromic"
  },
  {
    "id": "fact_041",
    "deck": "facts",
    "section": "CSF Examination",
    "section_icon": "\ud83d\udca7",
    "question": "What is the normal CSF glucose and what does low glucose suggest?",
    "answer": "Normal: 2/3 of blood glucose (~2.8\u20134.4 mmol/L); Low = bacterial/fungal meningitis (organisms consume glucose)",
    "tip": "\"CSF sugar = 2/3 of blood sugar \u2014 must always compare both\"",
    "explanation": "Viral meningitis usually has normal glucose; bacteria and fungi consume CSF glucose; TB causes moderately low glucose"
  },
  {
    "id": "fact_042",
    "deck": "facts",
    "section": "CSF Examination",
    "section_icon": "\ud83d\udca7",
    "question": "What stain is used for Cryptococcus in CSF?",
    "answer": "India Ink \u2014 Cryptococcus capsule appears as a clear halo around the dark background",
    "tip": "\"India Ink = Invisible capsule = Cryptococcus\"",
    "explanation": "Cryptococcal capsule repels the ink particles creating a clear halo; seen in immunocompromised patients (HIV/AIDS)"
  },
  {
    "id": "fact_043",
    "deck": "facts",
    "section": "CSF Examination",
    "section_icon": "\ud83d\udca7",
    "question": "What chamber is used for CSF cell count (TLC) and how many squares?",
    "answer": "Fuchs-Rosenthal chamber \u2014 18 squares (used for low cell count fluids like CSF and semen)",
    "tip": "\"Fuchs-Rosenthal: Fluid Rarely has Cells \u2014 use the bigger chamber\"",
    "explanation": "Neubauer has fewer squares (4 used for WBC); CSF has very few cells so Fuchs-Rosenthal's 18 squares improve accuracy of count"
  },
  {
    "id": "fact_044",
    "deck": "facts",
    "section": "CSF Examination",
    "section_icon": "\ud83d\udca7",
    "question": "Name the CSF findings in bacterial vs viral meningitis",
    "answer": "Bacterial: turbid, \u2191\u2191 neutrophils, \u2193\u2193 glucose, \u2191\u2191 protein; Viral: clear, \u2191 lymphocytes, normal glucose, mildly \u2191 protein",
    "tip": "\"Bacterial = Bad (turbid, neutrophils, low sugar); Viral = Variable (clear, lymphocytes, normal sugar)\"",
    "explanation": "This distinction is the most critical clinical decision in meningitis \u2014 bacterial requires urgent antibiotics; confusion is dangerous"
  },
  {
    "id": "fact_045",
    "deck": "facts",
    "section": "LFT, RFT & Clinical Chemistry",
    "section_icon": "\u2697\ufe0f",
    "question": "Which enzyme is most specific for hepatocellular damage and why?",
    "answer": "ALT (SGPT) \u2014 predominantly found in liver cytosol; more liver-specific than AST",
    "tip": "\"ALT = A Liver Test; AST = Also in muscle, heart, kidney\"",
    "explanation": "AST rises in MI, muscle disease; ALT rise >3\u00d7 ULN is the most specific indicator of hepatocellular injury"
  },
  {
    "id": "fact_046",
    "deck": "facts",
    "section": "LFT, RFT & Clinical Chemistry",
    "section_icon": "\u2697\ufe0f",
    "question": "What is the significance of AST:ALT ratio >2:1?",
    "answer": "Suggests alcoholic liver disease",
    "tip": "\"2:1 = Two drinks Too many (alcoholic hepatitis)\"",
    "explanation": "In alcoholic hepatitis, mitochondrial AST is released preferentially; ratio <1 in viral hepatitis (ALT > AST)"
  },
  {
    "id": "fact_047",
    "deck": "facts",
    "section": "LFT, RFT & Clinical Chemistry",
    "section_icon": "\u2697\ufe0f",
    "question": "What does a raised ALP with raised bilirubin but normal transaminases suggest?",
    "answer": "Obstructive (cholestatic) jaundice",
    "tip": "\"ALP up + ALT normal = blocked bile duct, not liver cells dying\"",
    "explanation": "ALP is produced in bile duct epithelium; obstruction causes regurgitation into blood; transaminases stay low if hepatocytes are intact"
  },
  {
    "id": "fact_048",
    "deck": "facts",
    "section": "LFT, RFT & Clinical Chemistry",
    "section_icon": "\u2697\ufe0f",
    "question": "What is the significance of serum creatinine over BUN for renal function?",
    "answer": "Creatinine is more specific \u2014 not affected by diet or liver disease; BUN rises in high protein intake, dehydration, GI bleed",
    "tip": "\"Creatinine = Consistent kidney marker; BUN = Bounces with diet\"",
    "explanation": "BUN:Creatinine ratio >20:1 suggests prerenal cause; <10:1 suggests intrinsic renal disease"
  },
  {
    "id": "fact_049",
    "deck": "facts",
    "section": "LFT, RFT & Clinical Chemistry",
    "section_icon": "\u2697\ufe0f",
    "question": "What is eGFR and how is it used to stage CKD?",
    "answer": "Estimated Glomerular Filtration Rate \u2014 calculated from creatinine, age, sex; CKD stages G1 (>90) to G5 (<15 mL/min/1.73m\u00b2)",
    "tip": "\"eGFR stages: G1 normal \u2192 G5 dialysis; 90-60-45-30-15\"",
    "explanation": "eGFR is more clinically useful than raw creatinine because it corrects for age and muscle mass \u2014 an elderly woman with creatinine of 1.0 may still have CKD stage 3"
  }
];
