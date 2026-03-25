var APP_DATA = {
  "scenes": [
    {
      "id": "0-tv-area",
      "name": "TV Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3522.5,
      "initialViewParameters": {
        "yaw": 0.02036139118823499,
        "pitch": -0.005639270480301661,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -1.575260475964221,
          "pitch": 0.2882959651586887,
          "rotation": 3.141592653589793,
          "target": "5-family-living"
        },
        {
          "yaw": -0.8697156710101215,
          "pitch": 0.04478725627202529,
          "rotation": 1.5707963267948966,
          "target": "2-kitchen"
        },
        {
          "yaw": -2.2077990180771074,
          "pitch": 0.12473097930561217,
          "rotation": 4.71238898038469,
          "target": "1-living-area"
        },
        {
          "yaw": -1.1363828255098696,
          "pitch": 0.08725230110478677,
          "rotation": 3.141592653589793,
          "target": "3-dining-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living-area",
      "name": "Living Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3522.5,
      "initialViewParameters": {
        "yaw": 0.030764788441063118,
        "pitch": 0.010063642054547017,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.900630415920654,
          "pitch": 0.08567682326973802,
          "rotation": 0,
          "target": "0-tv-area"
        },
        {
          "yaw": -1.1138375122810533,
          "pitch": 0.21658985970748645,
          "rotation": 4.71238898038469,
          "target": "5-family-living"
        },
        {
          "yaw": -0.649301483206699,
          "pitch": 0.15724312885067349,
          "rotation": 1.5707963267948966,
          "target": "4-master-bedroom-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3522.5,
      "initialViewParameters": {
        "yaw": 0.04161938985525104,
        "pitch": -0.003759513653534441,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 2.790964366457872,
          "pitch": 0.20090599382032792,
          "rotation": 3.141592653589793,
          "target": "5-family-living"
        },
        {
          "yaw": -3.0335151369050077,
          "pitch": 0.21525963948136884,
          "rotation": 3.141592653589793,
          "target": "3-dining-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dining-area",
      "name": "Dining Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.1295215305911661,
        "pitch": -0.0019794935528381075,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -2.722445608559685,
          "pitch": 0.2144001230757766,
          "rotation": 3.141592653589793,
          "target": "5-family-living"
        },
        {
          "yaw": -3.1222825096741857,
          "pitch": 0.06264236270391343,
          "rotation": 5.497787143782138,
          "target": "0-tv-area"
        },
        {
          "yaw": -2.608761020793132,
          "pitch": 0.028643549963176085,
          "rotation": 0,
          "target": "4-master-bedroom-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-master-bedroom-",
      "name": "Master Bedroom ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -2.322477832623653,
          "pitch": 0.23762383209413684,
          "rotation": 0,
          "target": "5-family-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-family-living",
      "name": "Family Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 3522.5,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.0022205743761709584,
          "pitch": 0.08418227787741017,
          "rotation": 0,
          "target": "1-living-area"
        },
        {
          "yaw": -0.4551003109721101,
          "pitch": 0.05908739448517153,
          "rotation": 0,
          "target": "4-master-bedroom-"
        },
        {
          "yaw": -1.4133159762917842,
          "pitch": 0.14613107375413747,
          "rotation": 0,
          "target": "0-tv-area"
        },
        {
          "yaw": 2.827444984973015,
          "pitch": 0.01426570871951327,
          "rotation": 0,
          "target": "2-kitchen"
        },
        {
          "yaw": 2.412960734168374,
          "pitch": 0.060394133902837766,
          "rotation": 3.141592653589793,
          "target": "3-dining-area"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Ambadi Chiyyaram 360",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
