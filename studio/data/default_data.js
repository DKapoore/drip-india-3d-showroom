window.KAPOORE_DEFAULT_DATA = {
  "productsManifest": {
    "schemaVersion": "1.0.0",
    "libraryName": "Kapoore Art — Drip India 3D Product Library",
    "modelsBasePath": "03_Textured_GLB/",
    "products": [
      {
        "productId": "di_01_button_dripper",
        "productName": "Button Dripper (Adjustable)",
        "category": "drippers",
        "modelFile": "01_Button_Dripper_PBR.glb",
        "thumbnail": "04_Previews/01_Button_Dripper_Before_After.png",
        "sizeMB": 4.81,
        "scaleUnit": "normalized",
        "diameterMM": 16,
        "connectorType": "barb_4mm",
        "compatibleConnections": [
          "lateral_16mm",
          "micro_tube_4mm",
          "button_dripper"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "DripIndia_Button_Dripper"
        ],
        "materialCount": 4,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            0,
            0,
            -0.32
          ],
          "outletLocal": [
            0,
            0,
            0.34
          ],
          "internalPathLocal": [
            [
              0,
              0,
              -0.32
            ],
            [
              0,
              0.04,
              -0.1
            ],
            [
              0,
              0.04,
              0.12
            ],
            [
              0,
              0,
              0.34
            ]
          ],
          "fxType": "drip_drops",
          "sprayAngleDeg": 12,
          "sprayRadius": 0.45
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "outside_water_flow",
          "complete_demo",
          "side_section_flow",
          "internal_external_combined",
          "farm_demo"
        ],
        "sectionView": true,
        "assemblyMode": "illustrative",
        "notes": "Single merged mesh with flush-fitted blue/black seam fix. Internal labyrinth path shown as illustrative overlay."
      },
      {
        "productId": "di_02_venturi_injector",
        "productName": "Venturi Fertilizer Injector",
        "category": "fertigation",
        "modelFile": "02_Venturi_Injector_PBR.glb",
        "thumbnail": "04_Previews/all_models_showcase.png",
        "sizeMB": 20.6,
        "scaleUnit": "normalized",
        "diameterMM": 32,
        "connectorType": "male_thread_1in",
        "compatibleConnections": [
          "pvc_pipe_32mm",
          "ball_valve",
          "frp_filter",
          "submain_line"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "DripIndia_Venturi_Injector",
          "Venturi_Print_Decal"
        ],
        "materialCount": 6,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            -0.45,
            0.42,
            0
          ],
          "outletLocal": [
            0.45,
            0.42,
            0
          ],
          "internalPathLocal": [
            [
              -0.45,
              0.42,
              0
            ],
            [
              -0.15,
              0.42,
              0
            ],
            [
              0,
              0.42,
              0
            ],
            [
              0.15,
              0.42,
              0
            ],
            [
              0.45,
              0.42,
              0
            ]
          ],
          "suctionPathLocal": [
            [
              0.22,
              -0.45,
              0
            ],
            [
              0.12,
              -0.35,
              0
            ],
            [
              0.02,
              -0.1,
              0
            ],
            [
              0,
              0.42,
              0
            ]
          ],
          "fxType": "pipe_flow",
          "sprayAngleDeg": 15,
          "sprayRadius": 0.6
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "complete_water_flow",
          "side_section_flow",
          "internal_external_combined",
          "product_connection",
          "complete_demo"
        ],
        "sectionView": true,
        "assemblyMode": "partial",
        "notes": "Main body + separate printed decal. Transparent suction hose preserved. Internal venturi throat shown as illustrative overlay."
      },
      {
        "productId": "di_03_brass_sprinkler_v1",
        "productName": "Brass Impact Sprinkler v1",
        "category": "sprinklers",
        "modelFile": "03_Brass_Impact_Sprinkler_PBR.glb",
        "thumbnail": "04_Previews/all_models_showcase.png",
        "sizeMB": 35.7,
        "scaleUnit": "normalized",
        "diameterMM": 25,
        "connectorType": "female_thread_3_4in",
        "compatibleConnections": [
          "riser_pipe",
          "pvc_pipe_32mm",
          "ball_valve"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "DripIndia_Brass_Impact_Sprinkler",
          "Sprinkler_Print_Decal"
        ],
        "materialCount": 8,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            0,
            -0.5,
            0
          ],
          "outletLocal": [
            0.22,
            0.3,
            0
          ],
          "outletDir": [
            0.88,
            0.47,
            0
          ],
          "internalPathLocal": [
            [
              0,
              -0.5,
              0
            ],
            [
              0,
              0.12,
              0
            ],
            [
              0.22,
              0.3,
              0
            ]
          ],
          "fxType": "spray_jet",
          "sprayAngleDeg": 24,
          "sprayRadius": 1.85
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "outside_water_flow",
          "spray_demo",
          "complete_demo",
          "side_section_flow",
          "farm_demo"
        ],
        "sectionView": true,
        "assemblyMode": "partial",
        "notes": "PBR brass & steel upgrade with preserved Drip India decal."
      },
      {
        "productId": "di_03_brass_sprinkler_v2",
        "productName": "Brass Impact Sprinkler v2 (3× Rod)",
        "category": "sprinklers",
        "modelFile": "03_Brass_Impact_Sprinkler_v2_BrassPBR_3xRod.glb",
        "thumbnail": "04_Previews/sprinkler_v2_brass_closeup.png",
        "sizeMB": 35.76,
        "scaleUnit": "normalized",
        "diameterMM": 25,
        "connectorType": "female_thread_3_4in",
        "compatibleConnections": [
          "riser_pipe",
          "pvc_pipe_32mm",
          "ball_valve",
          "lateral_16mm"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "DripIndia_Brass_Impact_Sprinkler_V2",
          "V2_Arrow_Decal",
          "V2_Logo_Decal"
        ],
        "materialCount": 10,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            -0.014,
            -0.49,
            0
          ],
          "outletLocal": [
            0.1,
            0.38,
            0
          ],
          "outletDir": [
            0.87,
            0.49,
            0
          ],
          "internalPathLocal": [
            [
              -0.014,
              -0.49,
              0
            ],
            [
              -0.014,
              0.25,
              0
            ],
            [
              0.1,
              0.38,
              0
            ]
          ],
          "fxType": "spray_jet",
          "sprayAngleDeg": 22,
          "sprayRadius": 2
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "outside_water_flow",
          "spray_demo",
          "complete_demo",
          "side_section_flow",
          "internal_external_combined",
          "product_connection",
          "farm_demo"
        ],
        "sectionView": true,
        "assemblyMode": "partial",
        "notes": "Hero PBR Brass Sprinkler with 3× extended brushed steel riser rod and preserved arrow + DRIP INDIA logo."
      },
      {
        "productId": "di_04_ball_valve_3in",
        "productName": "uPVC Ball Valve PN10 (3 in)",
        "category": "valves",
        "modelFile": "04_Ball_Valve_PN10_3in_PBR.glb",
        "thumbnail": "04_Previews/all_models_showcase.png",
        "sizeMB": 8.35,
        "scaleUnit": "normalized",
        "diameterMM": 90,
        "connectorType": "socket_90mm",
        "compatibleConnections": [
          "pvc_pipe_90mm",
          "mainline_90mm",
          "frp_filter"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "DripIndia_Ball_Valve_PN10_3in",
          "Valve_Label_Decal"
        ],
        "materialCount": 6,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            -0.48,
            -0.05,
            0
          ],
          "outletLocal": [
            0.48,
            -0.05,
            0
          ],
          "internalPathLocal": [
            [
              -0.48,
              -0.05,
              0
            ],
            [
              0,
              -0.05,
              0
            ],
            [
              0.48,
              -0.05,
              0
            ]
          ],
          "fxType": "pipe_flow",
          "sprayAngleDeg": 10,
          "sprayRadius": 0.5
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "complete_water_flow",
          "side_section_flow",
          "internal_external_combined",
          "product_connection",
          "complete_demo"
        ],
        "sectionView": true,
        "assemblyMode": "partial",
        "notes": "PBR grey uPVC valve with vibrant orange handle & preserved PN10 label. Valve bore shown as illustrative cutaway."
      },
      {
        "productId": "di_05_frp_sand_filter",
        "productName": "FRP Sand Filter Vessel",
        "category": "filters",
        "modelFile": "05_FRP_Sand_Filter_Vessel_PBR.glb",
        "thumbnail": "04_Previews/all_models_showcase.png",
        "sizeMB": 30.17,
        "scaleUnit": "normalized",
        "diameterMM": 90,
        "connectorType": "flange_90mm",
        "compatibleConnections": [
          "pvc_pipe_90mm",
          "ball_valve",
          "mainline_90mm",
          "venturi_injector"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "DripIndia_FRP_Filter_Vessel",
          "FRP_Badge_Decal",
          "FRP_Vessel_Tank"
        ],
        "materialCount": 7,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            0.38,
            0.25,
            0
          ],
          "outletLocal": [
            0.38,
            0.05,
            0
          ],
          "internalPathLocal": [
            [
              0.38,
              0.25,
              0
            ],
            [
              -0.15,
              0.34,
              0
            ],
            [
              -0.15,
              -0.22,
              0
            ],
            [
              0.38,
              0.05,
              0
            ]
          ],
          "fxType": "pipe_flow",
          "sprayAngleDeg": 10,
          "sprayRadius": 0.5
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "complete_water_flow",
          "side_section_flow",
          "internal_external_combined",
          "assembly",
          "exploded_view",
          "product_connection",
          "farm_demo"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Has separate FRP_Vessel_Tank, FRP_Badge_Decal & manifold/lid assembly nodes. Internal sand media bed is illustrative."
      },
      {
        "productId": "di_06_mini_sprinkler_v1",
        "productName": "Mini Sprinkler Assembly v1",
        "category": "sprinklers",
        "modelFile": "06_Mini_Sprinkler_PBR.glb",
        "thumbnail": "04_Previews/all_models_showcase.png",
        "sizeMB": 20.12,
        "scaleUnit": "normalized",
        "diameterMM": 16,
        "connectorType": "barb_4mm",
        "compatibleConnections": [
          "lateral_16mm",
          "micro_tube_4mm"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "DripIndia_Mini_Sprinkler"
        ],
        "materialCount": 7,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            0,
            -0.45,
            0
          ],
          "outletLocal": [
            0.02,
            0.44,
            0
          ],
          "outletDir": [
            0.75,
            0.45,
            0
          ],
          "internalPathLocal": [
            [
              0,
              -0.45,
              0
            ],
            [
              0,
              0.44,
              0
            ]
          ],
          "fxType": "spray_radial",
          "sprayAngleDeg": 32,
          "sprayRadius": 1.35
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "outside_water_flow",
          "spray_demo",
          "complete_demo",
          "side_section_flow",
          "farm_demo"
        ],
        "sectionView": true,
        "assemblyMode": "illustrative",
        "notes": "Brushed steel stake rod + black PP/PE + green/yellow nozzles."
      },
      {
        "productId": "di_06_mini_sprinkler_v2",
        "productName": "Mini Sprinkler Assembly v2",
        "category": "sprinklers",
        "modelFile": "06_Mini_Sprinkler_v2_PBR.glb",
        "thumbnail": "04_Previews/all_models_showcase.png",
        "sizeMB": 21.49,
        "scaleUnit": "normalized",
        "diameterMM": 16,
        "connectorType": "barb_4mm",
        "compatibleConnections": [
          "lateral_16mm",
          "micro_tube_4mm"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "DripIndia_Mini_Sprinkler_V2"
        ],
        "materialCount": 7,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            0,
            -0.46,
            0
          ],
          "outletLocal": [
            0.02,
            0.45,
            0
          ],
          "outletDir": [
            0.75,
            0.42,
            0
          ],
          "internalPathLocal": [
            [
              0,
              -0.46,
              0
            ],
            [
              0,
              0.45,
              0
            ]
          ],
          "fxType": "spray_radial",
          "sprayAngleDeg": 32,
          "sprayRadius": 1.4
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "outside_water_flow",
          "spray_demo",
          "complete_demo",
          "side_section_flow",
          "farm_demo"
        ],
        "sectionView": true,
        "assemblyMode": "illustrative",
        "notes": "Sleek glossy black feeder tube + brushed steel stake rod."
      },
      {
        "productId": "di_07_fogger_4way",
        "productName": "4-Way Fogger Assembly",
        "category": "foggers",
        "modelFile": "07_Fogger_4Way_Assembly_PBR.glb",
        "thumbnail": "04_Previews/all_models_showcase.png",
        "sizeMB": 7.38,
        "scaleUnit": "normalized",
        "diameterMM": 4,
        "connectorType": "barb_4mm",
        "compatibleConnections": [
          "micro_tube_4mm",
          "lateral_16mm"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "DripIndia_Fogger_4Way"
        ],
        "materialCount": 6,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            0,
            0.48,
            0
          ],
          "outletLocal": [
            0,
            -0.42,
            0
          ],
          "internalPathLocal": [
            [
              0,
              0.48,
              0
            ],
            [
              0,
              -0.42,
              0
            ]
          ],
          "fxType": "fog_4way",
          "sprayAngleDeg": 52,
          "sprayRadius": 1.25
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "fog_demo",
          "complete_demo",
          "side_section_flow",
          "internal_external_combined",
          "farm_demo"
        ],
        "sectionView": true,
        "assemblyMode": "illustrative",
        "notes": "Hanging 4-way fogger with off-white weight, green anti-drip valve & blue mist tips."
      },
      {
        "productId": "proc_rain_pipe",
        "productName": "Rain Pipe / Lapeta Pipe (Procedural Demo)",
        "category": "pipes",
        "modelFile": "PROCEDURAL:rain_pipe",
        "thumbnail": "",
        "sizeMB": 0,
        "scaleUnit": "meter",
        "diameterMM": 40,
        "connectorType": "layflat_40mm",
        "compatibleConnections": [
          "pvc_pipe_40mm",
          "submain_line",
          "ball_valve"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "PROC_RAIN_PIPE_BODY"
        ],
        "materialCount": 2,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "procedural",
          "inletLocal": [
            -1.2,
            0,
            0
          ],
          "outletLocal": [
            1.2,
            0,
            0
          ],
          "internalPathLocal": [
            [
              -1.2,
              0,
              0
            ],
            [
              0,
              0,
              0
            ],
            [
              1.2,
              0,
              0
            ]
          ],
          "fxType": "rain_pipe_jets",
          "sprayAngleDeg": 35,
          "sprayRadius": 1.1
        },
        "animations": [
          "pipe_expansion",
          "inside_water_flow",
          "outside_water_flow",
          "spray_demo",
          "complete_demo",
          "side_section_flow",
          "farm_demo"
        ],
        "sectionView": true,
        "assemblyMode": "illustrative",
        "notes": "True procedural cross-section deformation demo: flat-to-round expansion with anchored ends & laser-punched rain jets."
      },
      {
        "productId": "di_08_drip_tape_bundle",
        "productName": "Drip Tape Bundle Roll (Coil)",
        "category": "pipes",
        "modelFile": "08_Drip_Tape_Bundle_Roll_PBR.glb",
        "thumbnail": "04_Previews/08_DripTape_Bundle_Thumb.png",
        "sizeMB": 3.35,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "sizesMM": [
          12,
          16,
          20
        ],
        "spacingRangeCM": [
          30,
          120
        ],
        "dischargeLPH": [
          2,
          4
        ],
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm",
          "pvc_pipe_32mm",
          "ball_valve"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "Coil_Mesh",
          "COMPONENT_02_Front_Flange_Mesh",
          "COMPONENT_03_Back_Flange_Mesh",
          "Hub_Mesh"
        ],
        "materialCount": 3,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "drip_drops",
          "sprayAngleDeg": 10,
          "sprayRadius": 0.4
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "drip_tape_unroll",
          "exploded_view",
          "assembly"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Real Drip India reel flange label texture + layered coil + 5-spoke center core hub."
      },
      {
        "productId": "di_09_flat_drip_pipe",
        "productName": "Flat Drip Tape Pipe (Inline Dripper Inside)",
        "category": "drippers",
        "modelFile": "09_Flat_Drip_Pipe_Inline_PBR.glb",
        "thumbnail": "04_Previews/09_FlatDrip_Pipe_Thumb.png",
        "sizeMB": 1.45,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "sizesMM": [
          12,
          16,
          20
        ],
        "spacingRangeCM": [
          30,
          120
        ],
        "dischargeLPH": [
          2,
          4
        ],
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm",
          "pvc_pipe_32mm",
          "barb_4mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "FlatPipe_Mesh",
          "COMPONENT_02_Embedded_Flat_Dripper_Mesh",
          "Stripe_-0.04",
          "Stripe_0.04",
          "Hole_-0.10",
          "Hole_0.10"
        ],
        "materialCount": 4,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "inletLocal": [
            -0.5,
            0,
            0
          ],
          "outletLocal": [
            0.08,
            0.05,
            0
          ],
          "internalPathLocal": [
            [
              -0.5,
              0,
              0
            ],
            [
              0,
              0,
              0
            ],
            [
              0.08,
              0.05,
              0
            ]
          ],
          "fxType": "drip_drops",
          "sprayAngleDeg": 12,
          "sprayRadius": 0.45
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "outside_water_flow",
          "side_section_flow",
          "exploded_view",
          "assembly",
          "complete_demo"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Hollow dual-wall flat drip tape with dual blue stripes + REAL embedded Green 4 LPH flat dripper inside! Use Glass/Side Cut/Explode to inspect inside."
      },
      {
        "productId": "di_10_flat_dripper_set",
        "productName": "Flat Dripper Emitter Set (2 LPH Grey + 4 LPH Green)",
        "category": "drippers",
        "modelFile": "10_Flat_Dripper_Emitter_Set_PBR.glb",
        "thumbnail": "04_Previews/10_FlatDripper_Set_Thumb.png",
        "sizeMB": 3.34,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "dischargeLPH": [
          2,
          4
        ],
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Flat_Dripper_Green_4LPH_Body_Mesh",
          "COMPONENT_01_Flat_Dripper_Green_4LPH_SlotContrast_Mesh",
          "COMPONENT_02_Flat_Dripper_Grey_2LPH_Body_Mesh",
          "COMPONENT_02_Flat_Dripper_Grey_2LPH_SlotContrast_Mesh"
        ],
        "materialCount": 3,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "drip_drops",
          "sprayAngleDeg": 10,
          "sprayRadius": 0.35
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "exploded_view",
          "inside_water_flow"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Upgraded v2 matching reference: curved end flanges, 24-tooth micro-slit inlet filter comb, horizontal divider, sculptural rounded-chevron labyrinth, recessed exit pool & embossed 1.5/2LPH (charcoal grey) + DI/4LPH (green) with embedded PBR normal maps."
      },
      {
        "productId": "proc_drip_tape_bundle",
        "productName": "Drip Tape Bundle Roll/Unroll (Interactive)",
        "category": "pipes",
        "modelFile": "PROCEDURAL:drip_tape_bundle",
        "thumbnail": "04_Previews/08_DripTape_Bundle_Thumb.png",
        "sizeMB": 0,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "sizesMM": [
          12,
          16,
          20
        ],
        "spacingRangeCM": [
          30,
          120
        ],
        "dischargeLPH": [
          2,
          4
        ],
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm",
          "pvc_pipe_32mm",
          "ball_valve"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "PROC_DRIP_TAPE_BUNDLE_ROOT"
        ],
        "materialCount": 3,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "procedural",
          "fxType": "drip_drops",
          "sprayAngleDeg": 12,
          "sprayRadius": 0.4
        },
        "animations": [
          "drip_tape_unroll",
          "farm_demo",
          "showcase_360"
        ],
        "sectionView": true,
        "assemblyMode": "illustrative",
        "notes": "Live interactive Roll/Unroll reel with selectable 12/16/20mm pipe size, 30–120cm dripper spacing & 2/4 LPH discharge!"
      },
      {
        "productId": "di_11_hyglo_bundle_coil",
        "productName": "Hyglo Inline Pipe Bundle Coil (Round)",
        "category": "pipes",
        "modelFile": "11_Hyglo_Pipe_Bundle_Coil_PBR.glb",
        "thumbnail": "04_Previews/11_Hyglo_Bundle_Thumb.png",
        "sizeMB": 2.24,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "sizesMM": [
          12,
          16,
          20
        ],
        "spacingRangeCM": [
          30,
          120
        ],
        "dischargeLPH": [
          2,
          4
        ],
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm",
          "pvc_pipe_32mm",
          "ball_valve"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "HygloCoil_Mesh",
          "HygloDots_Mesh",
          "HygloStripes_Mesh",
          "HygloStraps_Mesh",
          "Tag_0_Mesh",
          "Tag_1_Mesh"
        ],
        "materialCount": 5,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "drip_drops",
          "sprayAngleDeg": 10,
          "sprayRadius": 0.45
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "exploded_view",
          "assembly",
          "farm_demo"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Open-center multi-layer stacked coiled round black pipe bundle (56 turns) with spaced inline dripper bulges/outlets, blue stripes, 4 white straps & 2 red-bordered tags."
      },
      {
        "productId": "di_12_hyglo_inline_pipe",
        "productName": "Hyglo Round Inline Drip Pipe (Dripper Inside)",
        "category": "drippers",
        "modelFile": "12_Hyglo_Inline_Drip_Pipe_PBR.glb",
        "thumbnail": "04_Previews/12_Hyglo_Pipe_Thumb.png",
        "sizeMB": 1.55,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "sizesMM": [
          12,
          16,
          20
        ],
        "spacingRangeCM": [
          30,
          120
        ],
        "dischargeLPH": [
          2,
          4
        ],
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm",
          "pvc_pipe_32mm",
          "barb_4mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "HygloPipe_Mesh",
          "COMPONENT_02_Embedded_Hyglo_Dripper_Mesh",
          "BlueStripe_76",
          "BlueStripe_104",
          "GreenHole_-0.11",
          "GreenHole_0.11"
        ],
        "materialCount": 3,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "inletLocal": [
            -0.5,
            0,
            0
          ],
          "outletLocal": [
            0.1,
            0.06,
            0
          ],
          "internalPathLocal": [
            [
              -0.5,
              0,
              0
            ],
            [
              0,
              0,
              0
            ],
            [
              0.1,
              0.06,
              0
            ]
          ],
          "fxType": "drip_drops",
          "sprayAngleDeg": 12,
          "sprayRadius": 0.45
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "outside_water_flow",
          "side_section_flow",
          "exploded_view",
          "assembly",
          "complete_demo"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Round dual-wall black inline pipe with dual blue stripes, ribbed bulge, 2 green outlet holes & REAL embedded Green cylindrical Hyglo dripper inside!"
      },
      {
        "productId": "di_13_hyglo_cylindrical_dripper",
        "productName": "Hyglo Cylindrical Inline Dripper",
        "category": "drippers",
        "modelFile": "13_Hyglo_Cylindrical_Dripper_PBR.glb",
        "thumbnail": "04_Previews/13_Hyglo_Dripper_Thumb.png",
        "sizeMB": 0.89,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "dischargeLPH": [
          2,
          4
        ],
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "HygloDripper_Body_Mesh",
          "HygloDripper_FilterSlots_Mesh",
          "Text"
        ],
        "materialCount": 2,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "drip_drops",
          "sprayAngleDeg": 10,
          "sprayRadius": 0.35
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "exploded_view",
          "inside_water_flow"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "ONE single hollow cylindrical Hyglo inline dripper matching palm photo: double-stepped end flanges, front 4 parallel sealing ribs + embossed '15', back twin zig-zag chevron labyrinth channels, slotted inlet filter combs & embedded PBR normal map."
      },
      {
        "productId": "di_14_fitting_start_conn",
        "productName": "Tape Start Connector (Barb × Ring Lock)",
        "category": "fittings",
        "modelFile": "14_Fitting_Tape_Start_Connector_PBR.glb",
        "thumbnail": "04_Previews/20_Drip_Fittings_Showcase.png",
        "sizeMB": 2.24,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm",
          "pvc_pipe_32mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Main_Body_Mesh",
          "COMPONENT_02_Blue_Lock_Nut_Mesh"
        ],
        "materialCount": 2,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "inletLocal": [
            0.44,
            0,
            0
          ],
          "outletLocal": [
            -0.44,
            0,
            0
          ],
          "internalPathLocal": [
            [
              0.44,
              0,
              0
            ],
            [
              -0.44,
              0,
              0
            ]
          ],
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "exploded_view",
          "assembly"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Black PP double-barb × separable blue ring-lock compression nut (01/09.png). Embossed DRIP INDIA."
      },
      {
        "productId": "di_15_fitting_tape_joiner",
        "productName": "Tape Joiner (Dual Ring Lock)",
        "category": "fittings",
        "modelFile": "15_Fitting_Tape_Joiner_RingLock_PBR.glb",
        "thumbnail": "04_Previews/20_Drip_Fittings_Showcase.png",
        "sizeMB": 2.24,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Main_Body_Mesh",
          "COMPONENT_02_Blue_Lock_Nut_L_Mesh",
          "COMPONENT_03_Blue_Lock_Nut_R_Mesh"
        ],
        "materialCount": 2,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "inletLocal": [
            -0.46,
            0,
            0
          ],
          "outletLocal": [
            0.46,
            0,
            0
          ],
          "internalPathLocal": [
            [
              -0.46,
              0,
              0
            ],
            [
              0.46,
              0,
              0
            ]
          ],
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "exploded_view",
          "assembly"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Dual separable blue ring-lock compression nuts + central stop collar (02/07/08.png). Embossed DRIP INDIA."
      },
      {
        "productId": "di_16_fitting_endcap_loop",
        "productName": "Tape End Cap (Ring Lock + Pull Loop)",
        "category": "fittings",
        "modelFile": "16_Fitting_Tape_EndCap_Loop_PBR.glb",
        "thumbnail": "04_Previews/20_Drip_Fittings_Showcase.png",
        "sizeMB": 2.19,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Main_Body_Mesh",
          "COMPONENT_02_Blue_Lock_Nut_Mesh",
          "Loop_Mesh"
        ],
        "materialCount": 2,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": false,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "exploded_view",
          "assembly"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Drip tape closed end cap with separable blue ring-lock nut & solid D-ring pull loop (03.png)."
      },
      {
        "productId": "di_17_fitting_blue_joiner",
        "productName": "Blue Barbed Straight Joiner",
        "category": "fittings",
        "modelFile": "17_Fitting_Blue_Barbed_Joiner_PBR.glb",
        "thumbnail": "04_Previews/20_Drip_Fittings_Showcase.png",
        "sizeMB": 0.62,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Main_Body_Mesh"
        ],
        "materialCount": 1,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "inletLocal": [
            -0.46,
            0,
            0
          ],
          "outletLocal": [
            0.46,
            0,
            0
          ],
          "internalPathLocal": [
            [
              -0.46,
              0,
              0
            ],
            [
              0.46,
              0,
              0
            ]
          ],
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow"
        ],
        "sectionView": true,
        "assemblyMode": "illustrative",
        "notes": "Solid Drip India Blue symmetric double-barbed straight coupler (04.png). Embossed DRIP INDIA."
      },
      {
        "productId": "di_18_fitting_black_tee",
        "productName": "Black Barbed Tee Fitting",
        "category": "fittings",
        "modelFile": "18_Fitting_Black_Tee_Barbed_PBR.glb",
        "thumbnail": "04_Previews/20_Drip_Fittings_Showcase.png",
        "sizeMB": 1.7,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Tee_Run_Mesh",
          "COMPONENT_02_Tee_Branch_Mesh"
        ],
        "materialCount": 1,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "inletLocal": [
            -0.48,
            0,
            0
          ],
          "outletLocal": [
            0.48,
            0,
            0
          ],
          "internalPathLocal": [
            [
              -0.48,
              0,
              0
            ],
            [
              0.48,
              0,
              0
            ]
          ],
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "3-way barbed lateral Tee fitting with hollow bore & embossed DRIP INDIA (05.png)."
      },
      {
        "productId": "di_19_fitting_black_elbow",
        "productName": "Black Barbed 90° Elbow",
        "category": "fittings",
        "modelFile": "19_Fitting_Black_Elbow_90_PBR.glb",
        "thumbnail": "04_Previews/20_Drip_Fittings_Showcase.png",
        "sizeMB": 1.76,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "ElbowBend_Mesh",
          "COMPONENT_02_Elbow_Leg_Z_Mesh",
          "COMPONENT_03_Elbow_Leg_X_Mesh",
          "Gusset_Mesh"
        ],
        "materialCount": 1,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "inletLocal": [
            -0.48,
            0,
            0
          ],
          "outletLocal": [
            0,
            0.48,
            0
          ],
          "internalPathLocal": [
            [
              -0.48,
              0,
              0
            ],
            [
              -0.1,
              0.1,
              0
            ],
            [
              0,
              0.48,
              0
            ]
          ],
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "90° barbed lateral elbow with 3 sharp barbs per leg, stiffening gusset web & embossed DRIP INDIA (06.png)."
      },
      {
        "productId": "di_20_fitting_figure8_endcap",
        "productName": "Blue Figure-8 End Cap",
        "category": "fittings",
        "modelFile": "20_Fitting_Blue_Figure8_EndCap_PBR.glb",
        "thumbnail": "04_Previews/20_Drip_Fittings_Showcase.png",
        "sizeMB": 0.6,
        "scaleUnit": "meter",
        "diameterMM": 16,
        "connectorType": "lateral_16mm",
        "compatibleConnections": [
          "lateral_16mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "Fig8_Mesh"
        ],
        "materialCount": 1,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": false,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup"
        ],
        "sectionView": false,
        "assemblyMode": "illustrative",
        "notes": "Drip India Blue figure-8 fold-over lateral flush end plug with embossed DRIP INDIA (10.png)."
      },
      {
        "productId": "di_21_hydro_cyclone_filter",
        "productName": "Hydro Cyclone Sand Separator Filter",
        "category": "filters",
        "modelFile": "21_Hydro_Cyclone_Filter_PBR.glb",
        "thumbnail": "04_Previews/21_Hydro_Cyclone_Thumb.png",
        "sizeMB": 8.05,
        "scaleUnit": "meter",
        "diameterMM": 90,
        "connectorType": "flange_90mm",
        "compatibleConnections": [
          "flange_90mm",
          "socket_90mm",
          "pvc_pipe_90mm",
          "ball_valve",
          "frp_filter"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "Tank_Mesh",
          "Cone_Mesh",
          "ClampRing_Mesh",
          "VortexHead_Mesh",
          "OutletFlange_Mesh",
          "VBand_Mesh",
          "DrainValve_Mesh",
          "ValveHandle_Mesh",
          "LowerFlange_Mesh",
          "FlangeBolts_Mesh"
        ],
        "materialCount": 6,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            -0.3,
            0.42,
            0
          ],
          "outletLocal": [
            -0.02,
            0.56,
            0
          ],
          "internalPathLocal": [
            [
              -0.3,
              0.42,
              0
            ],
            [
              0.12,
              0.3,
              0.1
            ],
            [
              -0.1,
              0.16,
              -0.09
            ],
            [
              0.06,
              0.02,
              0.06
            ],
            [
              -0.02,
              -0.18,
              0
            ],
            [
              -0.02,
              0.56,
              0
            ]
          ],
          "fxType": "pipe_flow",
          "sprayAngleDeg": 12,
          "sprayRadius": 0.5
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow",
          "internal_external_combined",
          "exploded_view",
          "assembly",
          "farm_demo",
          "complete_demo"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Real multi-part assembly: collector tank + A-frame legs, stainless V-band clamp, grey uPVC flush drain valve w/ orange handle, 4-bolt SS flange, cyclone cone, clamp ring, vortex head & 8-bolt flanges. Internal helical vortex path is illustrative overlay."
      },
      {
        "productId": "di_22_disc_filter",
        "productName": "Disc Filter + Red Stacked Disc Cartridge",
        "category": "filters",
        "modelFile": "22_Disc_Filter_PBR.glb",
        "thumbnail": "04_Previews/22_Disc_Filter_Thumb.png",
        "sizeMB": 3.93,
        "scaleUnit": "meter",
        "diameterMM": 63,
        "connectorType": "male_thread_1in",
        "compatibleConnections": [
          "pvc_pipe_32mm",
          "ball_valve",
          "frp_filter",
          "submain_line"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "FilterBowl_Mesh",
          "ClampRing_Mesh",
          "UpperHead_Mesh",
          "TopCap_Mesh",
          "BrassInsert_Mesh",
          "CartridgeFrame_Mesh",
          "RedDiscStack_Mesh"
        ],
        "materialCount": 4,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            0.22,
            0.25,
            0
          ],
          "outletLocal": [
            -0.46,
            0.25,
            0
          ],
          "internalPathLocal": [
            [
              0.22,
              0.25,
              0
            ],
            [
              -0.12,
              0.2,
              0
            ],
            [
              -0.12,
              -0.2,
              0
            ],
            [
              -0.46,
              0.25,
              0
            ]
          ],
          "fxType": "pipe_flow",
          "sprayAngleDeg": 12,
          "sprayRadius": 0.45
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow",
          "internal_external_combined",
          "exploded_view",
          "assembly",
          "farm_demo",
          "complete_demo"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Real multi-part assembly: black PP housing (threaded inlet/outlet, brass insert port, test ports, waist clamp w/ latch, ribbed bowl) + separate 3-tier red stacked disc cartridge."
      },
      {
        "productId": "di_23_screen_filter",
        "productName": "Screen Filter 2 + Fine Woven Mesh Cartridge",
        "category": "filters",
        "modelFile": "23_Screen_Filter_PBR.glb",
        "thumbnail": "04_Previews/23_Screen_Filter_Thumb.png",
        "sizeMB": 4.19,
        "scaleUnit": "meter",
        "diameterMM": 63,
        "connectorType": "male_thread_1in",
        "compatibleConnections": [
          "pvc_pipe_32mm",
          "ball_valve",
          "frp_filter",
          "submain_line"
        ],
        "hasInternalGeometry": false,
        "meshNodes": [
          "FilterBowl_Mesh",
          "ClampRing_Mesh",
          "UpperHead_Mesh",
          "TopCap_Mesh",
          "BrassInsert_Mesh",
          "ScreenCaps_Mesh",
          "ScreenCollar_Mesh",
          "WovenMesh_Mesh"
        ],
        "materialCount": 5,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "illustrative_overlay",
          "inletLocal": [
            0.22,
            0.25,
            0
          ],
          "outletLocal": [
            -0.46,
            0.25,
            0
          ],
          "internalPathLocal": [
            [
              0.22,
              0.25,
              0
            ],
            [
              -0.12,
              0.2,
              0
            ],
            [
              -0.12,
              -0.2,
              0
            ],
            [
              -0.46,
              0.25,
              0
            ]
          ],
          "fxType": "pipe_flow",
          "sprayAngleDeg": 12,
          "sprayRadius": 0.45
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow",
          "internal_external_combined",
          "exploded_view",
          "assembly",
          "farm_demo",
          "complete_demo"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Real multi-part assembly: black PP housing (threaded inlet/outlet, brass insert port, test ports, front-left hinged clamp latch, ribbed bowl) + separate fine woven stainless mesh screen cartridge w/ off-white collar."
      },
      {
        "productId": "di_24_lapeta_pipe_roll",
        "productName": "Lapeta Pipe Roll Bundle (Dual Blue Stripes)",
        "category": "pipes",
        "modelFile": "24_Lapeta_Pipe_Roll_Bundle_PBR.glb",
        "thumbnail": "04_Previews/24_Lapeta_Pipe_Thumb.png",
        "sizeMB": 0.9,
        "scaleUnit": "meter",
        "diameterMM": 100,
        "connectorType": "lapeta_pipe",
        "compatibleConnections": [
          "pvc_pipe_90mm",
          "ball_valve",
          "flange_90mm",
          "submain_line"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "LapetaRoll_Mesh",
          "RollStripes_Mesh",
          "LapetaTail_Mesh",
          "TailStripes_Mesh"
        ],
        "materialCount": 2,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "inletLocal": [
            0,
            0.44,
            -0.12
          ],
          "outletLocal": [
            0,
            0.013,
            0.74
          ],
          "internalPathLocal": [
            [
              0,
              0.44,
              -0.12
            ],
            [
              0,
              0.013,
              -0.12
            ],
            [
              0,
              0.013,
              0.74
            ]
          ],
          "fxType": "pipe_flow",
          "sprayAngleDeg": 10,
          "sprayRadius": 0.4
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow",
          "exploded_view",
          "assembly"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Wide satin/glossy black spiral-layered Lapeta Pipe roll with concentric wound side rings, hollow center bore, dual parallel blue stripes & hollow double-wall flat extended tail."
      },
      {
        "productId": "proc_lapeta_roll",
        "productName": "Lapeta Pipe (Interactive In-Place Unroll)",
        "category": "pipes",
        "modelFile": "PROCEDURAL:lapeta_roll",
        "thumbnail": "04_Previews/24_Lapeta_Pipe_Thumb.png",
        "sizeMB": 0,
        "scaleUnit": "meter",
        "diameterMM": 100,
        "connectorType": "lapeta_pipe",
        "compatibleConnections": [
          "pvc_pipe_90mm",
          "ball_valve",
          "flange_90mm",
          "submain_line"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "LAPETA_SPIN_PIVOT"
        ],
        "materialCount": 3,
        "texturesEmbedded": false,
        "waterFlow": {
          "enabled": true,
          "mode": "procedural",
          "fxType": "pipe_flow"
        },
        "animations": [
          "lapeta_in_place_unroll",
          "pipe_expansion",
          "showcase_360"
        ],
        "sectionView": false,
        "assemblyMode": "procedural",
        "notes": "Stationary-position Lapeta Pipe roll spinning in place while unrolling its dual-blue-striped flat tail forward, with optional Flat -> Round water inflation."
      },
      {
        "productId": "di_25_rain_pipe_40mm_roll",
        "productName": "Rain Pipe 40mm Roll Bundle (Drip India)",
        "category": "pipes",
        "modelFile": "25_Rain_Pipe_40mm_Roll_Bundle_PBR.glb",
        "thumbnail": "04_Previews/25_Rain_Pipe_40mm_Thumb.png",
        "sizeMB": 1.28,
        "scaleUnit": "meter",
        "diameterMM": 40,
        "connectorType": "rain_pipe",
        "compatibleConnections": [
          "pvc_pipe_40mm",
          "ball_valve",
          "submain_line",
          "lateral_16mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "RainPipeRoll_Sides_Mesh",
          "RainPipeRoll_Outer_Mesh",
          "RainPipeTail_Mesh",
          "TailBrandStrip_Mesh"
        ],
        "materialCount": 2,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "inletLocal": [
            0,
            0.43,
            -0.12
          ],
          "outletLocal": [
            0,
            0.012,
            0.8
          ],
          "internalPathLocal": [
            [
              0,
              0.43,
              -0.12
            ],
            [
              0,
              0.012,
              -0.12
            ],
            [
              0,
              0.012,
              0.8
            ]
          ],
          "fxType": "rain_spray",
          "sprayAngleDeg": 45,
          "sprayRadius": 1.3
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow",
          "exploded_view",
          "assembly"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Compact narrow Rain Pipe 40mm roll bundle matching Lapeta style with embedded 'dripindia Rain pipe 40 mm' branding texture, dual blue stripes, laser micro-hole clusters & Plastic006 PBR normal map."
      },
      {
        "productId": "proc_rain_pipe_roll",
        "productName": "Rain Pipe 40mm (Roll / Unroll + Rain Spray)",
        "category": "pipes",
        "modelFile": "PROCEDURAL:rain_pipe_roll",
        "thumbnail": "04_Previews/25_Rain_Pipe_40mm_Thumb.png",
        "sizeMB": 0,
        "scaleUnit": "meter",
        "diameterMM": 40,
        "connectorType": "rain_pipe",
        "compatibleConnections": [
          "pvc_pipe_40mm",
          "ball_valve",
          "submain_line"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "RAIN_PIPE_SPIN_PIVOT",
          "RAIN_PIPE_SPRAY_FX"
        ],
        "materialCount": 3,
        "texturesEmbedded": false,
        "waterFlow": {
          "enabled": true,
          "mode": "procedural",
          "fxType": "rain_spray",
          "sprayAngleDeg": 45,
          "sprayRadius": 1.3
        },
        "animations": [
          "rain_pipe_roll_spray",
          "pipe_expansion",
          "showcase_360"
        ],
        "sectionView": false,
        "assemblyMode": "procedural",
        "notes": "Interactive stationary Rain Pipe roll: unrolls forward, inflates flat -> round under pressure, and sprays angled micro-hole rain jets ONLY when inflated (0 spray when flat!)."
      },
      {
        "productId": "di_26_sprinkler_elbow_noclamp",
        "productName": "Sprinkler 90° Elbow (No-Clamp / C-Ring)",
        "category": "sprinklers",
        "modelFile": "26_Sprinkler_Elbow_NoClamp_PBR.glb",
        "thumbnail": "04_Previews/35_Sprinkler_Accessories_Showcase.png",
        "sizeMB": 0.93,
        "scaleUnit": "meter",
        "diameterMM": 63,
        "connectorType": "sprinkler_cring_63mm",
        "compatibleConnections": [
          "sprinkler_cring_63mm",
          "pvc_pipe_63mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Elbow_Body_Mesh"
        ],
        "materialCount": 1,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Matched to ortho sheet Row 1: hollow 90° HDPE elbow with 2-rib tapered male spigot & twin-flange C-ring female socket (no clamp)."
      },
      {
        "productId": "di_27_sprinkler_elbow_withclamp",
        "productName": "Sprinkler 90° Elbow (Black Metal Clamp)",
        "category": "sprinklers",
        "modelFile": "27_Sprinkler_Elbow_WithClamp_PBR.glb",
        "thumbnail": "04_Previews/27_Sprinkler_Elbow_WithClamp_Thumb.png",
        "sizeMB": 5.09,
        "scaleUnit": "meter",
        "diameterMM": 75,
        "connectorType": "sprinkler_clamp_63mm",
        "compatibleConnections": [
          "sprinkler_clamp_63mm",
          "pvc_pipe_63mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Elbow_Body_Mesh",
          "COMPONENT_02_Black_Metal_Clamp_Mesh",
          "COMPONENT_03_Steel_Pivot_Pins_Mesh"
        ],
        "materialCount": 3,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow",
          "exploded_view"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Exact stamped U-saddle black powder-coated metal latching clamp collar (per detached photo & IS 14151 Part 2 spec sheet) + glossy black HDPE 90° elbow + dome-head stainless rivet pivot pins."
      },
      {
        "productId": "di_28_sprinkler_tee_noclamp",
        "productName": "Sprinkler Tee (No-Clamp / Triple Spigot)",
        "category": "sprinklers",
        "modelFile": "28_Sprinkler_Tee_NoClamp_PBR.glb",
        "thumbnail": "04_Previews/35_Sprinkler_Accessories_Showcase.png",
        "sizeMB": 0.92,
        "scaleUnit": "meter",
        "diameterMM": 63,
        "connectorType": "sprinkler_cring_63mm",
        "compatibleConnections": [
          "sprinkler_cring_63mm",
          "pvc_pipe_63mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Tee_Body_Mesh"
        ],
        "materialCount": 1,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Matched to ortho sheet Row 3: 3-way HDPE sprinkler Tee with 3 ribbed spigot ends (no clamp yoke)."
      },
      {
        "productId": "di_29_sprinkler_tee_withclamp",
        "productName": "Sprinkler Tee (Black Metal Clamp — 1 Port)",
        "category": "sprinklers",
        "modelFile": "29_Sprinkler_Tee_WithClamp_PBR.glb",
        "thumbnail": "04_Previews/34_Latching_Clamp_All4_Preview.png",
        "sizeMB": 5.06,
        "scaleUnit": "meter",
        "diameterMM": 75,
        "connectorType": "sprinkler_clamp_63mm",
        "compatibleConnections": [
          "sprinkler_clamp_63mm",
          "pvc_pipe_63mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Tee_Body_Mesh",
          "COMPONENT_02_Black_Metal_Clamp_Mesh",
          "COMPONENT_03_Steel_Pivot_Pins_Mesh"
        ],
        "materialCount": 3,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "side_section_flow",
          "exploded_view"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "3-way HDPE sprinkler Tee with exact stamped U-saddle black powder-coated metal latching clamp collar on left run port + 2 ribbed spigots + dome-head stainless rivet pins."
      },
      {
        "productId": "di_30_sprinkler_foot_coupler_noclamp",
        "productName": "Sprinkler Gull-Wing Foot Coupler (No-Clamp)",
        "category": "sprinklers",
        "modelFile": "30_Sprinkler_Foot_Coupler_NoClamp_PBR.glb",
        "thumbnail": "04_Previews/35_Sprinkler_Accessories_Showcase.png",
        "sizeMB": 5.02,
        "scaleUnit": "meter",
        "diameterMM": 63,
        "connectorType": "sprinkler_cring_63mm",
        "compatibleConnections": [
          "sprinkler_cring_63mm",
          "riser_pipe"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Foot_Coupler_Body_Mesh",
          "COMPONENT_02_Bolts_And_Pins_Mesh"
        ],
        "materialCount": 2,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "exploded_view"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Matched to ortho sheet Row 5: upward-then-flat gull-wing stabilizer brackets, 4 GI hex bolts, compact riser boss & C-ring socket (no clamp)."
      },
      {
        "productId": "di_31_sprinkler_foot_coupler_withclamp",
        "productName": "Sprinkler Gull-Wing Foot Coupler (Black Metal Clamp)",
        "category": "sprinklers",
        "modelFile": "31_Sprinkler_Foot_Coupler_WithClamp_PBR.glb",
        "thumbnail": "04_Previews/34_Latching_Clamp_All4_Preview.png",
        "sizeMB": 5.04,
        "scaleUnit": "meter",
        "diameterMM": 75,
        "connectorType": "sprinkler_clamp_63mm",
        "compatibleConnections": [
          "sprinkler_clamp_63mm",
          "riser_pipe"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Foot_Coupler_Body_Mesh",
          "COMPONENT_02_Black_Metal_Clamp_Mesh",
          "COMPONENT_03_Bolts_And_Pins_Mesh"
        ],
        "materialCount": 3,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "exploded_view"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "Gull-wing stabilizer brackets, 4 GI hex bolts, compact riser boss + exact stamped U-saddle black powder-coated metal latching clamp collar & dome-head stainless rivet pins."
      },
      {
        "productId": "di_32_sprinkler_metal_clamp_ring",
        "productName": "Sprinkler Metal C-Clamp Band (Gold Zinc)",
        "category": "sprinklers",
        "modelFile": "32_Sprinkler_Metal_Clamp_Ring_PBR.glb",
        "thumbnail": "04_Previews/35_Sprinkler_Accessories_Showcase.png",
        "sizeMB": 5.78,
        "scaleUnit": "meter",
        "diameterMM": 63,
        "connectorType": "sprinkler_cring_63mm",
        "compatibleConnections": [
          "sprinkler_cring_63mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_Gold_Clamp_Ring_Mesh",
          "COMPONENT_02_Rubber_Bushings_Mesh"
        ],
        "materialCount": 2,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": false,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "exploded_view"
        ],
        "sectionView": false,
        "assemblyMode": "multi_node",
        "notes": "Matched to ortho sheet Row 8: wide rolled-rib gold zinc-chromate clamp band with flat stamped paddle eyelet tabs, hex bolts & rubber bushings."
      },
      {
        "productId": "di_33_sprinkler_end_cap",
        "productName": "Sprinkler HDPE End Cap Plug",
        "category": "sprinklers",
        "modelFile": "33_Sprinkler_End_Cap_PBR.glb",
        "thumbnail": "04_Previews/35_Sprinkler_Accessories_Showcase.png",
        "sizeMB": 0.78,
        "scaleUnit": "meter",
        "diameterMM": 63,
        "connectorType": "sprinkler_clamp_63mm",
        "compatibleConnections": [
          "sprinkler_clamp_63mm",
          "sprinkler_cring_63mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_End_Cap_Body_Mesh"
        ],
        "materialCount": 1,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": false,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup"
        ],
        "sectionView": true,
        "assemblyMode": "illustrative",
        "notes": "Matched to ortho sheet Row 9: hollow thick-walled black HDPE end cap with 2 outer sealing beads & flat closed face."
      },
      {
        "productId": "di_34_sprinkler_male_thread_adapter",
        "productName": "75mm Quick-Coupled GI Male Joiner (Black Metal Clamp)",
        "category": "sprinklers",
        "modelFile": "34_Sprinkler_Male_Thread_Adapter_PBR.glb",
        "thumbnail": "04_Previews/34_Latching_Clamp_All4_Preview.png",
        "sizeMB": 5.13,
        "scaleUnit": "meter",
        "diameterMM": 75,
        "connectorType": "sprinkler_clamp_63mm",
        "compatibleConnections": [
          "sprinkler_clamp_63mm",
          "pvc_pipe_63mm",
          "male_thread_2in"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_HDPE_Collar_Body_Mesh",
          "COMPONENT_02_Black_Metal_Clamp_Mesh",
          "COMPONENT_03_GI_Threaded_Coupler_And_Pins_Mesh"
        ],
        "materialCount": 3,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": true,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup",
          "inside_water_flow",
          "exploded_view"
        ],
        "sectionView": true,
        "assemblyMode": "multi_node",
        "notes": "75mm (2.5 in) IS 14151 Part 2 (CM/L - 3941871) Quick-Coupled Sprinkler Clamp & Joiner: heavy-duty HDPE collar body + stamped U-saddle black powder-coated metal latching clamp collar + zinc-plated mild steel threaded coupler & dome-head pins."
      },
      {
        "productId": "di_35_sprinkler_rubber_seal_ring",
        "productName": "Sprinkler EPDM Rubber Seal Gasket Ring",
        "category": "sprinklers",
        "modelFile": "35_Sprinkler_Rubber_Seal_Ring_PBR.glb",
        "thumbnail": "04_Previews/35_Sprinkler_Accessories_Showcase.png",
        "sizeMB": 1.63,
        "scaleUnit": "meter",
        "diameterMM": 63,
        "connectorType": "sprinkler_seal_63mm",
        "compatibleConnections": [
          "sprinkler_clamp_63mm",
          "sprinkler_cring_63mm"
        ],
        "hasInternalGeometry": true,
        "meshNodes": [
          "COMPONENT_01_EPDM_Seal_Ring_Mesh"
        ],
        "materialCount": 1,
        "texturesEmbedded": true,
        "waterFlow": {
          "enabled": false,
          "mode": "marker_detected",
          "fxType": "pipe_flow"
        },
        "animations": [
          "showcase_360",
          "product_closeup"
        ],
        "sectionView": false,
        "assemblyMode": "illustrative",
        "notes": "Thick black matte EPDM beveled V-lip coupler sealing gasket ring."
      }
    ]
  },
  "animationPresets": {
    "schemaVersion": "1.0.0",
    "presets": [
      {
        "id": "showcase_360",
        "name": "1. Product 360° Showcase",
        "duration": 10,
        "loop": true,
        "cameraPath": "orbit_360",
        "waterFx": "off",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": false,
        "desc": "Smooth 360° studio orbit around the selected product."
      },
      {
        "id": "product_closeup",
        "name": "2. Product Close-up",
        "duration": 6,
        "loop": false,
        "cameraPath": "closeup_wide",
        "waterFx": "off",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": false,
        "desc": "Macro hero push-in revealing brass/steel/polymer PBR texture detail."
      },
      {
        "id": "inside_water_flow",
        "name": "3. Inside Water Flow",
        "duration": 9,
        "loop": true,
        "cameraPath": "inlet_to_outlet",
        "waterFx": "inside",
        "cutaway": "transparent",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": false,
        "desc": "Translucent view tracking pressurized water particles from inlet to outlet."
      },
      {
        "id": "outside_water_flow",
        "name": "4. Outside Water Flow",
        "duration": 8,
        "loop": true,
        "cameraPath": "side_tracking",
        "waterFx": "outside",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": false,
        "desc": "External droplet/jet discharge synchronized with camera tracking."
      },
      {
        "id": "complete_water_flow",
        "name": "5. Complete Water Flow",
        "duration": 12,
        "loop": false,
        "cameraPath": "inlet_to_outlet",
        "waterFx": "both",
        "cutaway": "combined",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": false,
        "desc": "Full cycle: inlet highlight → internal flow → outlet discharge → wide reveal."
      },
      {
        "id": "spray_demo",
        "name": "6. Spray Demonstration",
        "duration": 9,
        "loop": true,
        "cameraPath": "orbit_360",
        "waterFx": "spray",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": false,
        "desc": "Adjustable spray cone/jet arcs with droplet spread and pressure glow."
      },
      {
        "id": "fog_demo",
        "name": "7. Fogger Mist Demonstration",
        "duration": 9,
        "loop": true,
        "cameraPath": "closeup_wide",
        "waterFx": "fog",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": false,
        "desc": "Fine micro-mist sprites emerging softly from fogger tips."
      },
      {
        "id": "pipe_expansion",
        "name": "8. Pipe Flat-to-Round Expansion",
        "duration": 10,
        "loop": true,
        "cameraPath": "side_tracking",
        "waterFx": "rain_expand",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": "animate_0_to_1",
        "farm": false,
        "desc": "Procedural Rain/Lapeta pipe inflating cross-sectionally under water pressure with anchored ends."
      },
      {
        "id": "assembly",
        "name": "9. Product Assembly",
        "duration": 9,
        "loop": false,
        "cameraPath": "iso_showcase",
        "waterFx": "off",
        "cutaway": "normal",
        "assembly": "animate_1_to_0",
        "pipeExpansion": 1,
        "farm": false,
        "desc": "Exploded parts smoothly converge into the finished product (honestly labelled if illustrative)."
      },
      {
        "id": "exploded_view",
        "name": "10. Exploded View",
        "duration": 7,
        "loop": false,
        "cameraPath": "iso_showcase",
        "waterFx": "off",
        "cutaway": "normal",
        "assembly": "animate_0_to_1",
        "pipeExpansion": 1,
        "farm": false,
        "desc": "Separates components cleanly with callout labels."
      },
      {
        "id": "product_connection",
        "name": "11. Product Connection",
        "duration": 10,
        "loop": false,
        "cameraPath": "side_tracking",
        "waterFx": "connection",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": false,
        "desc": "Animates two compatible products aligning, fitting together, and running water."
      },
      {
        "id": "irrigation_working",
        "name": "12. Irrigation System Working",
        "duration": 14,
        "loop": true,
        "cameraPath": "farm_overview",
        "waterFx": "both",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": true,
        "desc": "Live mainline → sub-main → lateral → emitter demonstration across crop rows."
      },
      {
        "id": "farm_demo",
        "name": "13. Farm Irrigation Demonstration",
        "duration": 14,
        "loop": true,
        "cameraPath": "ground_farm",
        "waterFx": "spray",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": true,
        "desc": "Ground-level agricultural farm tracking with active water source and irrigation lines."
      },
      {
        "id": "side_section_flow",
        "name": "14. Side-Section Water Flow",
        "duration": 10,
        "loop": true,
        "cameraPath": "front_to_back",
        "waterFx": "inside",
        "cutaway": "side_section",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": false,
        "desc": "Clean clipping-plane side cutaway revealing internal flow overlay."
      },
      {
        "id": "complete_demo",
        "name": "15. Internal + External Combined View",
        "duration": 16,
        "loop": false,
        "cameraPath": "inlet_to_outlet",
        "waterFx": "both",
        "cutaway": "combined",
        "assembly": 0,
        "pipeExpansion": 1,
        "farm": true,
        "desc": "Complete Product Working Demonstration: external → cutaway internal → outlet discharge → farm context."
      },
      {
        "id": "drip_tape_unroll",
        "name": "16. Drip Tape Bundle Roll / Unroll",
        "duration": 12,
        "loop": true,
        "cameraPath": "side_tracking",
        "waterFx": "off",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "dripTapeRoll": "animate_0_to_1",
        "farm": true,
        "desc": "Unrolls Drip India tape bundle across farm with 12/16/20mm size, 30–120cm spacing & 2/4 LPH dripping!"
      },
      {
        "id": "lapeta_in_place_unroll",
        "name": "17. Lapeta Pipe In-Place Unroll",
        "duration": 12,
        "loop": true,
        "cameraPath": "side_tracking",
        "waterFx": "off",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "lapetaUnroll": "animate_0_to_1",
        "farm": false,
        "desc": "Stationary-position Lapeta roll spins and unrolls flat dual-blue-striped pipe forward, with optional water inflation!"
      },
      {
        "id": "rain_pipe_roll_spray",
        "name": "18. Rain Pipe 40mm Unroll + Rain Spray",
        "duration": 14,
        "loop": true,
        "cameraPath": "side_tracking",
        "waterFx": "off",
        "cutaway": "normal",
        "assembly": 0,
        "pipeExpansion": 1,
        "rainPipeRoll": "animate_unroll_inflate_spray",
        "farm": true,
        "desc": "Unrolls flat branded Rain Pipe 40mm (no spray while flat!), inflates round under pressure & launches angled micro-hole rain spray!"
      }
    ]
  },
  "connectionRules": {
    "schemaVersion": "1.0.0",
    "note": "Compatibility rules prevent silently connecting mismatched pipe diameters or fittings.",
    "connectorTypes": {
      "barb_4mm": {
        "label": "4mm Micro Barb / Lateral Punch",
        "nominalMM": 4,
        "compatibleWith": [
          "barb_4mm",
          "micro_tube_4mm",
          "lateral_16mm"
        ]
      },
      "micro_tube_4mm": {
        "label": "4mm Micro Tube",
        "nominalMM": 4,
        "compatibleWith": [
          "barb_4mm",
          "micro_tube_4mm",
          "lateral_16mm"
        ]
      },
      "lateral_16mm": {
        "label": "16mm Lateral Pipe",
        "nominalMM": 16,
        "compatibleWith": [
          "lateral_16mm",
          "barb_4mm",
          "micro_tube_4mm",
          "pvc_pipe_32mm"
        ]
      },
      "female_thread_3_4in": {
        "label": "3/4\" Female Threaded (BSP)",
        "nominalMM": 25,
        "compatibleWith": [
          "riser_pipe",
          "male_thread_3_4in",
          "pvc_pipe_32mm"
        ]
      },
      "riser_pipe": {
        "label": "Riser Pipe (3/4\" Male)",
        "nominalMM": 25,
        "compatibleWith": [
          "female_thread_3_4in",
          "pvc_pipe_32mm",
          "lateral_16mm"
        ]
      },
      "male_thread_1in": {
        "label": "1\" Male Threaded (BSP)",
        "nominalMM": 32,
        "compatibleWith": [
          "pvc_pipe_32mm",
          "submain_line",
          "ball_valve",
          "frp_filter"
        ]
      },
      "pvc_pipe_32mm": {
        "label": "32mm PVC / Sub-main",
        "nominalMM": 32,
        "compatibleWith": [
          "male_thread_1in",
          "female_thread_3_4in",
          "riser_pipe",
          "lateral_16mm",
          "layflat_40mm"
        ]
      },
      "layflat_40mm": {
        "label": "40mm Rain / Lapeta Pipe",
        "nominalMM": 40,
        "compatibleWith": [
          "pvc_pipe_32mm",
          "submain_line",
          "layflat_40mm"
        ]
      },
      "socket_90mm": {
        "label": "90mm (3\") uPVC Socket",
        "nominalMM": 90,
        "compatibleWith": [
          "socket_90mm",
          "flange_90mm",
          "pvc_pipe_90mm",
          "mainline_90mm"
        ]
      },
      "flange_90mm": {
        "label": "90mm (3\") Flanged Manifold",
        "nominalMM": 90,
        "compatibleWith": [
          "socket_90mm",
          "flange_90mm",
          "pvc_pipe_90mm",
          "mainline_90mm",
          "male_thread_1in"
        ]
      }
    },
    "fittings": [
      {
        "id": "takeoff_grommet",
        "label": "Grommet + Take-off Connector",
        "forPairs": [
          "lateral_16mm",
          "pvc_pipe_32mm"
        ]
      },
      {
        "id": "barb_joiner",
        "label": "4mm Straight Barb Joiner",
        "forPairs": [
          "barb_4mm",
          "micro_tube_4mm"
        ]
      },
      {
        "id": "threaded_coupler",
        "label": "Threaded Reducer / Coupler",
        "forPairs": [
          "male_thread_1in",
          "female_thread_3_4in",
          "riser_pipe"
        ]
      },
      {
        "id": "flange_union",
        "label": "PN10 Union / Flange Gasket",
        "forPairs": [
          "socket_90mm",
          "flange_90mm"
        ]
      },
      {
        "id": "layflat_adapter",
        "label": "Layflat Collar + Clamp",
        "forPairs": [
          "layflat_40mm",
          "pvc_pipe_32mm"
        ]
      }
    ],
    "quickPairs": [
      {
        "label": "FRP Filter → 3\" Ball Valve",
        "a": "di_05_frp_sand_filter",
        "b": "di_04_ball_valve_3in",
        "fitting": "flange_union"
      },
      {
        "label": "Ball Valve → Venturi Injector",
        "a": "di_04_ball_valve_3in",
        "b": "di_02_venturi_injector",
        "fitting": "threaded_coupler"
      },
      {
        "label": "Venturi → Rain Pipe (Layflat)",
        "a": "di_02_venturi_injector",
        "b": "proc_rain_pipe",
        "fitting": "layflat_adapter"
      },
      {
        "label": "Button Dripper → Mini Sprinkler",
        "a": "di_01_button_dripper",
        "b": "di_06_mini_sprinkler_v2",
        "fitting": "barb_joiner"
      },
      {
        "label": "Mini Sprinkler → 4-Way Fogger",
        "a": "di_06_mini_sprinkler_v2",
        "b": "di_07_fogger_4way",
        "fitting": "barb_joiner"
      },
      {
        "label": "Sprinkler v2 → Ball Valve (via Reducer)",
        "a": "di_03_brass_sprinkler_v2",
        "b": "di_04_ball_valve_3in",
        "fitting": "threaded_coupler"
      }
    ]
  },
  "sampleProject": {
    "projectVersion": "2.0.0",
    "projectName": "Drip India Brass Sprinkler Demo",
    "savedAt": "2026-12-21T11:25:00+05:30",
    "activeProductId": "di_03_brass_sprinkler_v2",
    "sceneProducts": [
      {
        "productId": "di_03_brass_sprinkler_v2",
        "pos": [
          0,
          0,
          0
        ],
        "rotDeg": [
          0,
          0,
          0
        ],
        "scale": 1
      }
    ],
    "activePresetId": "complete_demo",
    "duration": 14,
    "water": {
      "speed": 1.2,
      "color": "#2cb8ff",
      "opacity": 0.78,
      "pressure": 0.72,
      "density": 1,
      "sprayAngle": 24,
      "fogDensity": 0.8,
      "flowDir": 1
    },
    "cutaway": {
      "mode": "combined",
      "axis": "z",
      "position": 0,
      "opacity": 0.38
    },
    "farm": {
      "enabled": true,
      "source": "well",
      "showPipes": true,
      "showCrops": true
    },
    "lighting": {
      "preset": "studio",
      "exposure": 1.08,
      "envIntensity": 1.15,
      "yaw": 38
    },
    "background": "studio",
    "cameraKeyframes": []
  }
};
