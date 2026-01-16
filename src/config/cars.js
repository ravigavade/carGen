export const CARS = {
  brz: {
    id: "brz",
    name: "Subaru BRZ",
    model: "/models/cars/brz/2024_subaru_brz_ts.glb",
    scale: 0.01,

    accessories: {
      wing: {
        gt: {
          model: "/models/cars/brz/bigWing1.glb",
          position: [0, 0.012, -0.018],
          rotation: [0, 0, 0],
          scale: 0.01,
        },
        ducktail: {
          model: "/models/cars/brz/universal_spoiler_1.glb",
          position: [0, 0.012, -0.019],
          rotation: [0, 0, 0],
          scale: 0.01,
        },
        universal: {
          model: "/models/cars/brz/universal_spoiler_2.glb",
          position: [0, 0.011, -0.0175],
          rotation: [0, 0, 0],
          scale: 0.01,
        },
      },
      aero: {
        kit: {
          model: "/models/cars/brz/brzAero.glb",
          position: [0, -0.0005, 0],
          rotation: [0, 0, 0],
          scale: 0.0055,
        },
      },
    },
  },

  bmw: {
    id: "bmw",
    name: "BMW M4",
    model: "/models/cars/bmw/2025_bmw_m4_competition.glb",
    scale: 0.01,

    accessories: {
      wing: {
        gt: {
          model: "/models/cars/bmw/universal_spoiler_1.glb",
          position: [0, 0.012, -0.022],
          rotation: [0, 0, 0],
          scale: 0.012,
        },
        ducktail: {
          model: "/models/cars/brz/universal_spoiler_1.glb",
          position: [0, 0.012, -0.021],
          rotation: [0, 0, 0],
          scale: 0.01,
        },
        universal: {
          model: "/models/cars/brz/universal_spoiler_2.glb",
          position: [0, 0.011, -0.02],
          rotation: [0, 0, 0],
          scale: 0.01,
        },
      },
      aero: {
        kit: {
          model: "/models/cars/brz/brzAero.glb",
          position: [0, -0.0006, 0.00099999],
          rotation: [0, 0, 0],
          scale: 0.0059,
        },
      },
    },
  },
};
