'use strict';
/* VSEPR 3D LAB v4.0 –  | Real Molecule Builder | Touch Puzzle | 50 Quiz */

/* ================================================ VSEPR DATA ================================================ */
const VSEPR_DATA = {
  AX2:{id:'AX2',axe:'AX\u2082',name:'Linear',nameThai:'\u0e40\u0e2a\u0e49\u0e19\u0e15\u0e23\u0e07',bp:2,lp:0,sn:2,electronGeom:'Linear',molecularGeom:'Linear',bondAngle:'180\u00b0',examples:['CO\u2082','BeCl\u2082','CS\u2082'],polar:false,polarReason:'\u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23\u0e2a\u0e21\u0e1a\u0e39\u0e23\u0e13\u0e4c Dipole \u0e0a\u0e19\u0e01\u0e31\u0e19\u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07 \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19 2 \u0e01\u0e25\u0e38\u0e48\u0e21\u0e08\u0e31\u0e14\u0e15\u0e31\u0e27\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21\u0e01\u0e31\u0e19 \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30 180\u00b0',positions:[[-2,0,0],[2,0,0]],lpPositions:[]},
  AX3:{id:'AX3',axe:'AX\u2083',name:'Trigonal Planar',nameThai:'\u0e2a\u0e32\u0e21\u0e40\u0e2b\u0e25\u0e35\u0e48\u0e22\u0e21\u0e41\u0e1a\u0e19\u0e23\u0e32\u0e1a',bp:3,lp:0,sn:3,electronGeom:'Trigonal Planar',molecularGeom:'Trigonal Planar',bondAngle:'120\u00b0',examples:['BF\u2083','SO\u2083','NO\u2083\u207b'],polar:false,polarReason:'Dipole \u0e2a\u0e32\u0e21\u0e17\u0e34\u0e28\u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07\u0e43\u0e19\u0e23\u0e30\u0e19\u0e32\u0e1a \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19 3 \u0e01\u0e25\u0e38\u0e48\u0e21\u0e08\u0e31\u0e14\u0e15\u0e31\u0e27\u0e43\u0e19\u0e23\u0e30\u0e19\u0e32\u0e1a\u0e40\u0e14\u0e35\u0e22\u0e27 \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30 120\u00b0',positions:[[2,0,0],[-1,1.732,0],[-1,-1.732,0]],lpPositions:[]},
  AX4:{id:'AX4',axe:'AX\u2084',name:'Tetrahedral',nameThai:'\u0e17\u0e23\u0e07\u0e2a\u0e35\u0e48\u0e2b\u0e19\u0e49\u0e32',bp:4,lp:0,sn:4,electronGeom:'Tetrahedral',molecularGeom:'Tetrahedral',bondAngle:'109.5\u00b0',examples:['CH\u2084','CCl\u2084','SiF\u2084'],polar:false,polarReason:'Dipole 4 \u0e17\u0e34\u0e28\u0e43\u0e19\u0e17\u0e23\u0e07\u0e2a\u0e35\u0e48\u0e2b\u0e19\u0e49\u0e32\u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23 \u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07\u0e2a\u0e21\u0e1a\u0e39\u0e23\u0e13\u0e4c \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19 4 \u0e01\u0e25\u0e38\u0e48\u0e21\u0e08\u0e31\u0e14\u0e15\u0e31\u0e27\u0e40\u0e1b\u0e47\u0e19\u0e17\u0e23\u0e07\u0e2a\u0e35\u0e48\u0e2b\u0e19\u0e49\u0e32 \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30 109.5\u00b0',positions:[[1.15,1.15,1.15],[1.15,-1.15,-1.15],[-1.15,1.15,-1.15],[-1.15,-1.15,1.15]],lpPositions:[]},
  AX5:{id:'AX5',axe:'AX\u2085',name:'Trigonal Bipyramidal',nameThai:'\u0e1e\u0e35\u0e23\u0e30\u0e21\u0e34\u0e14\u0e04\u0e39\u0e48\u0e10\u0e32\u0e19\u0e2a\u0e32\u0e21\u0e40\u0e2b\u0e25\u0e35\u0e48\u0e22\u0e21',bp:5,lp:0,sn:5,electronGeom:'Trigonal Bipyramidal',molecularGeom:'Trigonal Bipyramidal',bondAngle:'90\u00b0, 120\u00b0, 180\u00b0',examples:['PCl\u2085','AsF\u2085'],polar:false,polarReason:'Dipole \u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07\u0e2a\u0e21\u0e1a\u0e39\u0e23\u0e13\u0e4c\u0e43\u0e19\u0e17\u0e38\u0e01\u0e17\u0e34\u0e28\u0e17\u0e32\u0e07 \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19 5 \u0e01\u0e25\u0e38\u0e48\u0e21 \u0e21\u0e35 3 \u0e15\u0e33\u0e41\u0e2b\u0e19\u0e48\u0e07 Equatorial \u0e41\u0e25\u0e30 2 \u0e15\u0e33\u0e41\u0e2b\u0e19\u0e48\u0e07 Axial \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e15\u0e48\u0e32\u0e07\u0e01\u0e31\u0e19',positions:[[2,0,0],[-1,1.732,0],[-1,-1.732,0],[0,0,2],[0,0,-2]],lpPositions:[]},
  AX6:{id:'AX6',axe:'AX\u2086',name:'Octahedral',nameThai:'\u0e17\u0e23\u0e07\u0e41\u0e1b\u0e14\u0e2b\u0e19\u0e49\u0e32',bp:6,lp:0,sn:6,electronGeom:'Octahedral',molecularGeom:'Octahedral',bondAngle:'90\u00b0, 180\u00b0',examples:['SF\u2086','PF\u2086\u207b'],polar:false,polarReason:'Dipole 6 \u0e17\u0e34\u0e28\u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23 \u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07\u0e2a\u0e21\u0e1a\u0e39\u0e23\u0e13\u0e4c \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19 6 \u0e01\u0e25\u0e38\u0e48\u0e21\u0e08\u0e31\u0e14\u0e15\u0e31\u0e27\u0e1a\u0e19\u0e41\u0e01\u0e19 \u00b1X \u00b1Y \u00b1Z \u0e21\u0e35\u0e04\u0e27\u0e32\u0e21\u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23\u0e2a\u0e39\u0e07\u0e21\u0e32\u0e01',positions:[[2,0,0],[-2,0,0],[0,2,0],[0,-2,0],[0,0,2],[0,0,-2]],lpPositions:[]},
  AX2E:{id:'AX2E',axe:'AX\u2082E',name:'Bent',nameThai:'\u0e07\u0e2d',bp:2,lp:1,sn:3,electronGeom:'Trigonal Planar',molecularGeom:'Bent',bondAngle:'~118\u00b0',examples:['SO\u2082','O\u2083'],polar:true,polarReason:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48\u0e1c\u0e25\u0e31\u0e01\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2d\u0e2d\u0e01 Dipole \u0e44\u0e21\u0e48\u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07\u0e01\u0e31\u0e19 \u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48\u0e43\u0e19 Trigonal Planar \u0e1c\u0e25\u0e31\u0e01\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2d\u0e2d\u0e01 \u0e21\u0e38\u0e21\u0e25\u0e14\u0e08\u0e32\u0e01 120\u00b0 \u0e40\u0e2b\u0e25\u0e37\u0e2d ~118\u00b0',positions:[[1.9,0.4,0],[-1.9,0.4,0]],lpPositions:[[0,2,0]]},
  AX3E:{id:'AX3E',axe:'AX\u2083E',name:'Trigonal Pyramidal',nameThai:'\u0e1e\u0e35\u0e23\u0e30\u0e21\u0e34\u0e14\u0e10\u0e32\u0e19\u0e2a\u0e32\u0e21\u0e40\u0e2b\u0e25\u0e35\u0e48\u0e22\u0e21',bp:3,lp:1,sn:4,electronGeom:'Tetrahedral',molecularGeom:'Trigonal Pyramidal',bondAngle:'~107\u00b0',examples:['NH\u2083','PCl\u2083','PH\u2083'],polar:true,polarReason:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48\u0e17\u0e33\u0e43\u0e2b\u0e49 Dipole \u0e44\u0e21\u0e48\u0e2a\u0e21\u0e14\u0e38\u0e25 \u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48\u0e43\u0e19 Tetrahedral \u0e1c\u0e25\u0e31\u0e01\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e43\u0e2b\u0e49\u0e41\u0e04\u0e1a\u0e25\u0e07 \u0e21\u0e38\u0e21\u0e25\u0e14\u0e08\u0e32\u0e01 109.5\u00b0 \u0e40\u0e2b\u0e25\u0e37\u0e2d ~107\u00b0',positions:[[1.15,1.15,1.15],[1.15,-1.15,-1.15],[-1.15,1.15,-1.15]],lpPositions:[[-1.15,-1.15,1.15]]},
  AX2E2:{id:'AX2E2',axe:'AX\u2082E\u2082',name:'Bent',nameThai:'\u0e07\u0e2d',bp:2,lp:2,sn:4,electronGeom:'Tetrahedral',molecularGeom:'Bent',bondAngle:'~104.5\u00b0',examples:['H\u2082O','H\u2082S','SCl\u2082'],polar:true,polarReason:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48\u0e1c\u0e25\u0e31\u0e01\u0e41\u0e23\u0e07\u0e21\u0e32\u0e01 Dipole \u0e0a\u0e35\u0e49\u0e41\u0e23\u0e07 \u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27\u0e21\u0e32\u0e01',description:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48\u0e43\u0e19 Tetrahedral \u0e1c\u0e25\u0e31\u0e01\u0e41\u0e23\u0e07\u0e21\u0e32\u0e01 \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e25\u0e14\u0e08\u0e32\u0e01 109.5\u00b0 \u0e40\u0e2b\u0e25\u0e37\u0e2d ~104.5\u00b0',positions:[[1.15,1.15,1.15],[-1.15,1.15,-1.15]],lpPositions:[[1.15,-1.15,-1.15],[-1.15,-1.15,1.15]]},
  AX4E:{id:'AX4E',axe:'AX\u2084E',name:'Seesaw',nameThai:'\u0e44\u0e21\u0e49\u0e01\u0e23\u0e30\u0e14\u0e32\u0e19\u0e2b\u0e01',bp:4,lp:1,sn:5,electronGeom:'Trigonal Bipyramidal',molecularGeom:'Seesaw',bondAngle:'<90\u00b0, <120\u00b0, 180\u00b0',examples:['SF\u2084','XeO\u2082F\u2082'],polar:true,polarReason:'\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e44\u0e21\u0e48\u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23 Dipole \u0e44\u0e21\u0e48\u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07 \u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e2d\u0e22\u0e39\u0e48\u0e15\u0e33\u0e41\u0e2b\u0e19\u0e48\u0e07 Equatorial \u0e43\u0e19 TBP \u0e40\u0e1e\u0e23\u0e32\u0e30\u0e25\u0e14\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01\u0e44\u0e14\u0e49\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 Axial',positions:[[0,0,2],[0,0,-2],[1.8,0.4,0],[-1.8,0.4,0]],lpPositions:[[0,-2.1,0]]},
  AX3E2:{id:'AX3E2',axe:'AX\u2083E\u2082',name:'T-shaped',nameThai:'\u0e23\u0e39\u0e1b\u0e15\u0e31\u0e27 T',bp:3,lp:2,sn:5,electronGeom:'Trigonal Bipyramidal',molecularGeom:'T-shaped',bondAngle:'~90\u00b0, 180\u00b0',examples:['ClF\u2083','BrF\u2083'],polar:true,polarReason:'\u0e23\u0e39\u0e1b\u0e15\u0e31\u0e27 T \u0e44\u0e21\u0e48\u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23 Dipole \u0e44\u0e21\u0e48\u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07 \u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48 Equatorial \u0e1c\u0e25\u0e31\u0e01\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e17\u0e35\u0e48\u0e40\u0e2b\u0e25\u0e37\u0e2d \u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e04\u0e25\u0e49\u0e32\u0e22\u0e15\u0e31\u0e27 T',positions:[[0,0,2],[0,0,-2],[2,0,0]],lpPositions:[[-1,1.5,0],[-1,-1.5,0]]},
  AX2E3:{id:'AX2E3',axe:'AX\u2082E\u2083',name:'Linear',nameThai:'\u0e40\u0e2a\u0e49\u0e19\u0e15\u0e23\u0e07',bp:2,lp:3,sn:5,electronGeom:'Trigonal Bipyramidal',molecularGeom:'Linear',bondAngle:'180\u00b0',examples:['XeF\u2082','I\u2083\u207b'],polar:false,polarReason:'\u0e1e\u0e31\u0e19\u0e18\u0e30 2 \u0e02\u0e49\u0e32\u0e07\u0e40\u0e17\u0e48\u0e32\u0e01\u0e31\u0e19 Dipole \u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07\u0e2a\u0e21\u0e1a\u0e39\u0e23\u0e13\u0e4c \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 3 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48 Equatorial \u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14 \u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2d\u0e22\u0e39\u0e48\u0e17\u0e35\u0e48\u0e15\u0e33\u0e41\u0e2b\u0e19\u0e48\u0e07 Axial \u0e2a\u0e2d\u0e07\u0e02\u0e49\u0e32\u0e07',positions:[[0,0,2],[0,0,-2]],lpPositions:[[2,0,0],[-1,1.732,0],[-1,-1.732,0]]},
  AX5E:{id:'AX5E',axe:'AX\u2085E',name:'Square Pyramidal',nameThai:'\u0e1e\u0e35\u0e23\u0e30\u0e21\u0e34\u0e14\u0e10\u0e32\u0e19\u0e2a\u0e35\u0e48\u0e40\u0e2b\u0e25\u0e35\u0e48\u0e22\u0e21',bp:5,lp:1,sn:6,electronGeom:'Octahedral',molecularGeom:'Square Pyramidal',bondAngle:'<90\u00b0, ~180\u00b0',examples:['BrF\u2085','IF\u2085'],polar:true,polarReason:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e14\u0e31\u0e19\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e17\u0e31\u0e49\u0e07 5 \u0e25\u0e07 Dipole \u0e23\u0e27\u0e21\u0e0a\u0e35\u0e49\u0e25\u0e07 \u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48\u0e43\u0e19 Octahedral \u0e14\u0e31\u0e19\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e17\u0e31\u0e49\u0e87\u0e2b\u0e49\u0e32\u0e25\u0e07 \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e25\u0e47\u0e01\u0e01\u0e27\u0e48\u0e32 90\u00b0 \u0e40\u0e25\u0e47\u0e01\u0e19\u0e49\u0e2d\u0e22',positions:[[2,0,0],[-2,0,0],[0,2,0],[0,-2,0],[0,0,2]],lpPositions:[[0,0,-2]]},
  AX4E2:{id:'AX4E2',axe:'AX\u2084E\u2082',name:'Square Planar',nameThai:'\u0e2a\u0e35\u0e48\u0e40\u0e2b\u0e25\u0e35\u0e48\u0e22\u0e21\u0e41\u0e1a\u0e19\u0e23\u0e32\u0e1a',bp:4,lp:2,sn:6,electronGeom:'Octahedral',molecularGeom:'Square Planar',bondAngle:'90\u00b0, 180\u00b0',examples:['XeF\u2084','ICl\u2084\u207b'],polar:false,polarReason:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21\u0e01\u0e31\u0e19 \u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07\u0e01\u0e31\u0e19 \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27',description:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21\u0e01\u0e31\u0e19\u0e43\u0e19 Octahedral \u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e25\u0e14\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01 \u0e1e\u0e31\u0e19\u0e18\u0e30 4 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e43\u0e19\u0e23\u0e30\u0e19\u0e32\u0e1a',positions:[[2,0,0],[-2,0,0],[0,2,0],[0,-2,0]],lpPositions:[[0,0,2],[0,0,-2]]}
};
const SHAPE_ORDER=['AX2','AX3','AX4','AX5','AX6','AX2E','AX3E','AX2E2','AX4E','AX3E2','AX2E3','AX5E','AX4E2'];

/* ================================================ REAL MOLECULES DB ================================================ */
const REAL_MOLECULES = {
  CO2:{id:'CO2',formula:'CO\u2082',nameThai:'\u0e04\u0e32\u0e23\u0e4c\u0e1a\u0e2d\u0e19\u0e44\u0e14\u0e2d\u0e2d\u0e01\u0e44\u0e0b\u0e14\u0e4c',centralAtom:'C',surroundingAtoms:['O','O'],bondTypes:['double','double'],bondPairs:2,lonePairs:0,axe:'AX\u2082',electronGeom:'Linear',molecularGeom:'Linear',bondAngle:'180\u00b0',polar:false,lewisText:'O=C=O',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d C (\u0e04\u0e32\u0e23\u0e4c\u0e1a\u0e2d\u0e19)','\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48\u0e01\u0e31\u0e1a O \u0e17\u0e31\u0e49\u0e07 2 \u0e14\u0e49\u0e32\u0e19 (O=C=O)','\u0e23\u0e2d\u0e1a C \u0e21\u0e35\u0e01\u0e25\u0e38\u0e48\u0e21\u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19 2 \u0e01\u0e25\u0e38\u0e48\u0e21','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e1a\u0e19 C','AXE = AX\u2082 (BP=2, LP=0)','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = Linear (\u0e40\u0e2a\u0e49\u0e19\u0e15\u0e23\u0e07)','\u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30 O-C-O = 180\u00b0'],
    atoms:[{sym:'O',pos:[-1.6,0,0],r:0.40},{sym:'C',pos:[0,0,0],r:0.36},{sym:'O',pos:[1.6,0,0],r:0.40}],bonds:[{a:0,b:1,order:2},{a:1,b:2,order:2}]},
  H2O:{id:'H2O',formula:'H\u2082O',nameThai:'\u0e19\u0e49\u0e33',centralAtom:'O',surroundingAtoms:['H','H'],bondTypes:['single','single'],bondPairs:2,lonePairs:2,axe:'AX\u2082E\u2082',electronGeom:'Tetrahedral',molecularGeom:'Bent',bondAngle:'~104.5\u00b0',polar:true,lewisText:'H\u2013O\u2013H (LP\u00d72)',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d O','\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a H 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21','O \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48','SN = BP+LP = 2+2 = 4','AXE = AX\u2082E\u2082','Electron Geometry = Tetrahedral (\u0e19\u0e31\u0e1a LP \u0e14\u0e49\u0e27\u0e22)','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = Bent \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30 ~104.5\u00b0'],
    atoms:[{sym:'O',pos:[0,0,0],r:0.42},{sym:'H',pos:[0.96,-0.93,0],r:0.28},{sym:'H',pos:[-0.96,-0.93,0],r:0.28}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1}],lpPositions:[[0,1.2,0],[-0.5,0.9,0.7]]},
  NH3:{id:'NH3',formula:'NH\u2083',nameThai:'\u0e41\u0e2d\u0e21\u0e42\u0e21\u0e40\u0e19\u0e35\u0e22',centralAtom:'N',surroundingAtoms:['H','H','H'],bondTypes:['single','single','single'],bondPairs:3,lonePairs:1,axe:'AX\u2083E',electronGeom:'Tetrahedral',molecularGeom:'Trigonal Pyramidal',bondAngle:'~107\u00b0',polar:true,lewisText:'N(H)\u2083 (LP\u00d71)',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d N','\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a H 3 \u0e2d\u0e30\u0e15\u0e2d\u0e21','N \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48','SN = 3+1 = 4','AXE = AX\u2083E','Electron Geometry = Tetrahedral','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = Trigonal Pyramidal \u0e21\u0e38\u0e21 ~107\u00b0'],
    atoms:[{sym:'N',pos:[0,0.4,0],r:0.40},{sym:'H',pos:[1.03,-0.4,0.6],r:0.28},{sym:'H',pos:[-1.03,-0.4,0.6],r:0.28},{sym:'H',pos:[0,-0.4,-1.2],r:0.28}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1}],lpPositions:[[0,1.6,0]]},
  CH4:{id:'CH4',formula:'CH\u2084',nameThai:'\u0e21\u0e35\u0e40\u0e17\u0e19',centralAtom:'C',surroundingAtoms:['H','H','H','H'],bondTypes:['single','single','single','single'],bondPairs:4,lonePairs:0,axe:'AX\u2084',electronGeom:'Tetrahedral',molecularGeom:'Tetrahedral',bondAngle:'109.5\u00b0',polar:false,lewisText:'C(H)\u2084',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d C','\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a H 4 \u0e2d\u0e30\u0e15\u0e2d\u0e21','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e1a\u0e19 C','SN = 4+0 = 4','AXE = AX\u2084','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = Tetrahedral \u0e21\u0e38\u0e21 109.5\u00b0'],
    atoms:[{sym:'C',pos:[0,0,0],r:0.38},{sym:'H',pos:[1.03,1.03,1.03],r:0.28},{sym:'H',pos:[1.03,-1.03,-1.03],r:0.28},{sym:'H',pos:[-1.03,1.03,-1.03],r:0.28},{sym:'H',pos:[-1.03,-1.03,1.03],r:0.28}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1}]},
  BF3:{id:'BF3',formula:'BF\u2083',nameThai:'\u0e42\u0e1a\u0e23\u0e2d\u0e19\u0e44\u0e15\u0e23\u0e1f\u0e25\u0e39\u0e2d\u0e44\u0e23\u0e14\u0e4c',centralAtom:'B',surroundingAtoms:['F','F','F'],bondTypes:['single','single','single'],bondPairs:3,lonePairs:0,axe:'AX\u2083',electronGeom:'Trigonal Planar',molecularGeom:'Trigonal Planar',bondAngle:'120\u00b0',polar:false,lewisText:'B(F)\u2083',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d B','\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a F 3 \u0e2d\u0e30\u0e15\u0e2d\u0e21','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e1a\u0e19 B','SN = 3','AXE = AX\u2083','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = Trigonal Planar \u0e21\u0e38\u0e21 120\u00b0'],
    atoms:[{sym:'B',pos:[0,0,0],r:0.36},{sym:'F',pos:[1.5,0,0],r:0.38},{sym:'F',pos:[-0.75,1.3,0],r:0.38},{sym:'F',pos:[-0.75,-1.3,0],r:0.38}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1}]},
  SO2:{id:'SO2',formula:'SO\u2082',nameThai:'\u0e0b\u0e31\u0e25\u0e40\u0e1f\u0e2d\u0e23\u0e4c\u0e44\u0e14\u0e2d\u0e2d\u0e01\u0e44\u0e0b\u0e14\u0e4c',centralAtom:'S',surroundingAtoms:['O','O'],bondTypes:['double','double'],bondPairs:2,lonePairs:1,axe:'AX\u2082E',electronGeom:'Trigonal Planar',molecularGeom:'Bent',bondAngle:'~118\u00b0',polar:true,lewisText:'O=S=O (LP\u00d71)',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d S','\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48\u0e01\u0e31\u0e1a O 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21','S \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48','SN = 2+1 = 3','AXE = AX\u2082E','Electron Geometry = Trigonal Planar','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = Bent \u0e21\u0e38\u0e21 ~118\u00b0'],
    atoms:[{sym:'S',pos:[0,0,0],r:0.44},{sym:'O',pos:[1.4,0.6,0],r:0.38},{sym:'O',pos:[-1.4,0.6,0],r:0.38}],bonds:[{a:0,b:1,order:2},{a:0,b:2,order:2}],lpPositions:[[0,-1.4,0]]},
  PCl5:{id:'PCl5',formula:'PCl\u2085',nameThai:'\u0e1f\u0e2d\u0e2a\u0e1f\u0e2d\u0e23\u0e31\u0e2a\u0e40\u0e1e\u0e19\u0e15\u0e30\u0e04\u0e25\u0e2d\u0e44\u0e23\u0e14\u0e4c',centralAtom:'P',surroundingAtoms:['Cl','Cl','Cl','Cl','Cl'],bondTypes:['single','single','single','single','single'],bondPairs:5,lonePairs:0,axe:'AX\u2085',electronGeom:'Trigonal Bipyramidal',molecularGeom:'Trigonal Bipyramidal',bondAngle:'90\u00b0, 120\u00b0, 180\u00b0',polar:false,lewisText:'PCl\u2085',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d P','\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a Cl 5 \u0e2d\u0e30\u0e15\u0e2d\u0e21','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e1a\u0e19 P','SN = 5','AXE = AX\u2085 → Trigonal Bipyramidal','3 Equatorial + 2 Axial'],
    atoms:[{sym:'P',pos:[0,0,0],r:0.44},{sym:'Cl',pos:[1.6,0,0],r:0.46},{sym:'Cl',pos:[-0.8,1.38,0],r:0.46},{sym:'Cl',pos:[-0.8,-1.38,0],r:0.46},{sym:'Cl',pos:[0,0,2.0],r:0.46},{sym:'Cl',pos:[0,0,-2.0],r:0.46}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1},{a:0,b:5,order:1}]},
  SF4:{id:'SF4',formula:'SF\u2084',nameThai:'\u0e0b\u0e31\u0e25\u0e40\u0e1f\u0e2d\u0e23\u0e4c\u0e40\u0e15\u0e15\u0e23\u0e30\u0e1f\u0e25\u0e39\u0e2d\u0e44\u0e23\u0e14\u0e4c',centralAtom:'S',surroundingAtoms:['F','F','F','F'],bondTypes:['single','single','single','single'],bondPairs:4,lonePairs:1,axe:'AX\u2084E',electronGeom:'Trigonal Bipyramidal',molecularGeom:'Seesaw',bondAngle:'<90\u00b0, <120\u00b0',polar:true,lewisText:'SF\u2084 (LP\u00d71)',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d S','BP=4 LP=1 SN=5','AXE = AX\u2084E','Electron Geometry = Trigonal Bipyramidal','\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e2d\u0e22\u0e39\u0e48 Equatorial','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = Seesaw (\u0e44\u0e21\u0e49\u0e01\u0e23\u0e30\u0e14\u0e32\u0e19\u0e2b\u0e01)'],
    atoms:[{sym:'S',pos:[0,0,0],r:0.44},{sym:'F',pos:[0,0,1.8],r:0.36},{sym:'F',pos:[0,0,-1.8],r:0.36},{sym:'F',pos:[1.65,0.35,0],r:0.36},{sym:'F',pos:[-1.65,0.35,0],r:0.36}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1}],lpPositions:[[0,-1.9,0]]},
  ClF3:{id:'ClF3',formula:'ClF\u2083',nameThai:'\u0e04\u0e25\u0e2d\u0e23\u0e35\u0e19\u0e44\u0e15\u0e23\u0e1f\u0e25\u0e39\u0e2d\u0e44\u0e23\u0e14\u0e4c',centralAtom:'Cl',surroundingAtoms:['F','F','F'],bondTypes:['single','single','single'],bondPairs:3,lonePairs:2,axe:'AX\u2083E\u2082',electronGeom:'Trigonal Bipyramidal',molecularGeom:'T-shaped',bondAngle:'~90\u00b0, 180\u00b0',polar:true,lewisText:'ClF\u2083 (LP\u00d72)',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d Cl','BP=3 LP=2 SN=5','AXE = AX\u2083E\u2082','Electron Geometry = Trigonal Bipyramidal','\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48 Equatorial','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = T-shaped (\u0e23\u0e39\u0e1b\u0e15\u0e31\u0e27 T)'],
    atoms:[{sym:'Cl',pos:[0,0,0],r:0.46},{sym:'F',pos:[0,0,1.8],r:0.36},{sym:'F',pos:[0,0,-1.8],r:0.36},{sym:'F',pos:[1.8,0,0],r:0.36}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1}],lpPositions:[[-1,1.5,0],[-1,-1.5,0]]},
  XeF2:{id:'XeF2',formula:'XeF\u2082',nameThai:'\u0e0b\u0e35\u0e19\u0e2d\u0e19\u0e44\u0e14\u0e1f\u0e25\u0e39\u0e2d\u0e44\u0e23\u0e14\u0e4c',centralAtom:'Xe',surroundingAtoms:['F','F'],bondTypes:['single','single'],bondPairs:2,lonePairs:3,axe:'AX\u2082E\u2083',electronGeom:'Trigonal Bipyramidal',molecularGeom:'Linear',bondAngle:'180\u00b0',polar:false,lewisText:'F\u2013Xe\u2013F (LP\u00d73)',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d Xe (\u0e41\u0e01\u0e4a\u0e2a\u0e21\u0e35\u0e15\u0e23\u0e30\u0e01\u0e39\u0e25)','BP=2 LP=3 SN=5','AXE = AX\u2082E\u2083','Electron Geometry = Trigonal Bipyramidal','\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 3 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48 Equatorial \u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14 \u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2d\u0e22\u0e39\u0e48 Axial','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = Linear \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27'],
    atoms:[{sym:'Xe',pos:[0,0,0],r:0.50},{sym:'F',pos:[0,0,2.0],r:0.36},{sym:'F',pos:[0,0,-2.0],r:0.36}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1}],lpPositions:[[1.5,0,0],[-0.75,1.3,0],[-0.75,-1.3,0]]},
  SF6:{id:'SF6',formula:'SF\u2086',nameThai:'\u0e0b\u0e31\u0e25\u0e40\u0e1f\u0e2d\u0e23\u0e4c\u0e40\u0e2e\u0e01\u0e0b\u0e30\u0e1f\u0e25\u0e39\u0e2d\u0e44\u0e23\u0e14\u0e4c',centralAtom:'S',surroundingAtoms:['F','F','F','F','F','F'],bondTypes:['single','single','single','single','single','single'],bondPairs:6,lonePairs:0,axe:'AX\u2086',electronGeom:'Octahedral',molecularGeom:'Octahedral',bondAngle:'90\u00b0, 180\u00b0',polar:false,lewisText:'SF\u2086',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d S','BP=6 LP=0 SN=6','AXE = AX\u2086 → Octahedral','\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23\u0e2a\u0e21\u0e1a\u0e39\u0e23\u0e13\u0e4c \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27'],
    atoms:[{sym:'S',pos:[0,0,0],r:0.44},{sym:'F',pos:[1.8,0,0],r:0.36},{sym:'F',pos:[-1.8,0,0],r:0.36},{sym:'F',pos:[0,1.8,0],r:0.36},{sym:'F',pos:[0,-1.8,0],r:0.36},{sym:'F',pos:[0,0,1.8],r:0.36},{sym:'F',pos:[0,0,-1.8],r:0.36}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1},{a:0,b:5,order:1},{a:0,b:6,order:1}]},
  BrF5:{id:'BrF5',formula:'BrF\u2085',nameThai:'\u0e42\u0e1a\u0e23\u0e21\u0e35\u0e19\u0e40\u0e1e\u0e19\u0e15\u0e30\u0e1f\u0e25\u0e39\u0e2d\u0e44\u0e23\u0e14\u0e4c',centralAtom:'Br',surroundingAtoms:['F','F','F','F','F'],bondTypes:['single','single','single','single','single'],bondPairs:5,lonePairs:1,axe:'AX\u2085E',electronGeom:'Octahedral',molecularGeom:'Square Pyramidal',bondAngle:'<90\u00b0',polar:true,lewisText:'BrF\u2085 (LP\u00d71)',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d Br','BP=5 LP=1 SN=6','AXE = AX\u2085E','Electron Geometry = Octahedral','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = Square Pyramidal'],
    atoms:[{sym:'Br',pos:[0,0,0],r:0.48},{sym:'F',pos:[1.8,0,0],r:0.36},{sym:'F',pos:[-1.8,0,0],r:0.36},{sym:'F',pos:[0,1.8,0],r:0.36},{sym:'F',pos:[0,-1.8,0],r:0.36},{sym:'F',pos:[0,0,1.8],r:0.36}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1},{a:0,b:5,order:1}],lpPositions:[[0,0,-1.8]]},
  XeF4:{id:'XeF4',formula:'XeF\u2084',nameThai:'\u0e0b\u0e35\u0e19\u0e2d\u0e19\u0e40\u0e15\u0e15\u0e23\u0e30\u0e1f\u0e25\u0e39\u0e2d\u0e44\u0e23\u0e14\u0e4c',centralAtom:'Xe',surroundingAtoms:['F','F','F','F'],bondTypes:['single','single','single','single'],bondPairs:4,lonePairs:2,axe:'AX\u2084E\u2082',electronGeom:'Octahedral',molecularGeom:'Square Planar',bondAngle:'90\u00b0, 180\u00b0',polar:false,lewisText:'XeF\u2084 (LP\u00d72)',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d Xe','BP=4 LP=2 SN=6','AXE = AX\u2084E\u2082','Electron Geometry = Octahedral','\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21\u0e01\u0e31\u0e19 (\u0e25\u0e14\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01 LP-LP)','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25 = Square Planar \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27'],
    atoms:[{sym:'Xe',pos:[0,0,0],r:0.50},{sym:'F',pos:[1.9,0,0],r:0.36},{sym:'F',pos:[-1.9,0,0],r:0.36},{sym:'F',pos:[0,1.9,0],r:0.36},{sym:'F',pos:[0,-1.9,0],r:0.36}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1}],lpPositions:[[0,0,1.8],[0,0,-1.8]]},
  HCN:{id:'HCN',formula:'HCN',nameThai:'\u0e44\u0e2e\u0e42\u0e14\u0e23\u0e40\u0e08\u0e19\u0e44\u0e0b\u0e22\u0e32\u0e44\u0e19\u0e14\u0e4c',centralAtom:'C',surroundingAtoms:['H','N'],bondTypes:['single','triple'],bondPairs:2,lonePairs:0,axe:'AX\u2082',electronGeom:'Linear',molecularGeom:'Linear',bondAngle:'180\u00b0',polar:true,lewisText:'H\u2013C\u2261N',
    explanationSteps:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d C','C \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a H \u0e41\u0e25\u0e30\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2a\u0e32\u0e21\u0e01\u0e31\u0e1a N','BP=2 LP=0 SN=2','AXE = AX\u2082 → Linear','\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 \u0e40\u0e1e\u0e23\u0e32\u0e30 H \u0e41\u0e25\u0e30 N \u0e21\u0e35 EN \u0e15\u0e48\u0e32\u0e07\u0e01\u0e31\u0e19'],
    atoms:[{sym:'H',pos:[-1.8,0,0],r:0.28},{sym:'C',pos:[0,0,0],r:0.36},{sym:'N',pos:[1.6,0,0],r:0.38}],bonds:[{a:0,b:1,order:1},{a:1,b:2,order:3}]},
  O2:{id:'O2',formula:'O\u2082',nameThai:'\u0e2d\u0e2d\u0e01\u0e0b\u0e34\u0e40\u0e08\u0e19',centralAtom:'O',surroundingAtoms:['O'],bondTypes:['double'],bondPairs:1,lonePairs:2,axe:'AX\u2081',electronGeom:'Linear',molecularGeom:'Linear',bondAngle:'180\u00b0',polar:false,lewisText:'O=O',
    explanationSteps:['\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e44\u0e14\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e34\u0e01 O=O','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 \u0e40\u0e1e\u0e23\u0e32\u0e30\u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23'],
    atoms:[{sym:'O',pos:[-1.1,0,0],r:0.38},{sym:'O',pos:[1.1,0,0],r:0.38}],bonds:[{a:0,b:1,order:2}]},
  N2:{id:'N2',formula:'N\u2082',nameThai:'\u0e44\u0e19\u0e42\u0e15\u0e23\u0e40\u0e08\u0e19',centralAtom:'N',surroundingAtoms:['N'],bondTypes:['triple'],bondPairs:1,lonePairs:1,axe:'AX\u2081',electronGeom:'Linear',molecularGeom:'Linear',bondAngle:'180\u00b0',polar:false,lewisText:'N\u2261N',
    explanationSteps:['\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e44\u0e14\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e34\u0e01 N\u2261N','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 \u0e40\u0e1e\u0e23\u0e32\u0e30\u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23'],
    atoms:[{sym:'N',pos:[-1.1,0,0],r:0.38},{sym:'N',pos:[1.1,0,0],r:0.38}],bonds:[{a:0,b:1,order:3}]},
  C2H2:{id:'C2H2',formula:'C\u2082H\u2082',nameThai:'\u0e2d\u0e30\u0e40\u0e0b\u0e17\u0e34\u0e25\u0e35\u0e19',centralAtom:'C',surroundingAtoms:['C','H'],bondTypes:['triple','single'],bondPairs:2,lonePairs:0,axe:'AX\u2082',electronGeom:'Linear',molecularGeom:'Linear',bondAngle:'180\u00b0',polar:false,lewisText:'H\u2013C\u2261C\u2013H',
    explanationSteps:['H\u2013C\u2261C\u2013H \u0e41\u0e15\u0e48\u0e25\u0e30 C \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2a\u0e32\u0e21\u0e01\u0e31\u0e19\u0e41\u0e25\u0e30\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a H','AXE = AX\u2082 \u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07 Linear \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27'],
    atoms:[{sym:'H',pos:[-2.6,0,0],r:0.28},{sym:'C',pos:[-1.2,0,0],r:0.36},{sym:'C',pos:[1.2,0,0],r:0.36},{sym:'H',pos:[2.6,0,0],r:0.28}],bonds:[{a:0,b:1,order:1},{a:1,b:2,order:3},{a:2,b:3,order:1}]},
  C2H4:{id:'C2H4',formula:'C\u2082H\u2084',nameThai:'\u0e40\u0e2d\u0e17\u0e34\u0e25\u0e35\u0e19',centralAtom:'C',surroundingAtoms:['C','H','H'],bondTypes:['double','single','single'],bondPairs:3,lonePairs:0,axe:'AX\u2083',electronGeom:'Trigonal Planar',molecularGeom:'Trigonal Planar',bondAngle:'~120\u00b0',polar:false,lewisText:'H\u2082C=CH\u2082',
    explanationSteps:['H\u2082C=CH\u2082 C \u0e41\u0e15\u0e48\u0e25\u0e30\u0e15\u0e31\u0e27\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48\u0e01\u0e31\u0e19\u0e41\u0e25\u0e30\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e1a H 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21','AXE = AX\u2083 \u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07 Trigonal Planar \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27'],
    atoms:[{sym:'C',pos:[-0.67,0,0],r:0.36},{sym:'C',pos:[0.67,0,0],r:0.36},{sym:'H',pos:[-1.24,0.93,0],r:0.28},{sym:'H',pos:[-1.24,-0.93,0],r:0.28},{sym:'H',pos:[1.24,0.93,0],r:0.28},{sym:'H',pos:[1.24,-0.93,0],r:0.28}],bonds:[{a:0,b:1,order:2},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:1,b:4,order:1},{a:1,b:5,order:1}]},
  C2H6:{id:'C2H6',formula:'C\u2082H\u2086',nameThai:'\u0e2d\u0e35\u0e40\u0e17\u0e19',centralAtom:'C',surroundingAtoms:['C','H','H','H'],bondTypes:['single','single','single','single'],bondPairs:4,lonePairs:0,axe:'AX\u2084',electronGeom:'Tetrahedral',molecularGeom:'Tetrahedral',bondAngle:'~109.5\u00b0',polar:false,lewisText:'H\u2083C\u2013CH\u2083',
    explanationSteps:['H\u2083C\u2013CH\u2083 C \u0e41\u0e15\u0e48\u0e25\u0e30\u0e15\u0e31\u0e27\u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e01\u0e31\u0e19\u0e41\u0e25\u0e30\u0e01\u0e31\u0e1a H 3 \u0e2d\u0e30\u0e15\u0e2d\u0e21','AXE = AX\u2084 Tetrahedral \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27'],
    atoms:[{sym:'C',pos:[-0.76,0,0],r:0.36},{sym:'C',pos:[0.76,0,0],r:0.36},{sym:'H',pos:[-1.15,0.93,0.53],r:0.28},{sym:'H',pos:[-1.15,-0.93,0.53],r:0.28},{sym:'H',pos:[-1.15,0,-1.05],r:0.28},{sym:'H',pos:[1.15,0.93,-0.53],r:0.28},{sym:'H',pos:[1.15,-0.93,-0.53],r:0.28},{sym:'H',pos:[1.15,0,1.05],r:0.28}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1},{a:1,b:5,order:1},{a:1,b:6,order:1},{a:1,b:7,order:1}]}
};
const REAL_MOL_ORDER=['CO2','H2O','NH3','CH4','BF3','SO2','PCl5','SF4','ClF3','XeF2','SF6','BrF5','XeF4','HCN','O2','N2','C2H2','C2H4','C2H6'];

/* ================================================ UTILS ================================================ */
const EN={H:2.20,B:2.04,C:2.55,N:3.04,O:3.44,F:3.98,P:2.19,S:2.58,Cl:3.16,Br:2.96,Xe:2.60,As:2.18};
const ATOM_COLOR_HEX={H:0xffffff,C:0x606060,N:0x3050f8,O:0xff2010,F:0x90e050,Cl:0x1ff01f,Br:0xa62929,S:0xffff30,P:0xff8000,B:0xffb5b5,Xe:0x429eb0,default:0x22d3ee};
const ATOM_COLOR_CSS={H:'#e2e8f0',C:'#94a3b8',N:'#818cf8',O:'#f87171',F:'#86efac',Cl:'#4ade80',Br:'#a3643c',S:'#facc15',P:'#fb923c',B:'#fda4af',Xe:'#67e8f9',default:'#67e8f9'};
function getAtomColor(s){return ATOM_COLOR_HEX[s]||ATOM_COLOR_HEX.default;}
function getAtomCSS(s){return ATOM_COLOR_CSS[s]||ATOM_COLOR_CSS.default;}
function getDelta(a,b){return Math.abs((EN[a]||2.5)-(EN[b]||2.5));}
function bondTypeLabel(d){return d<0.4?{l:'Nonpolar Cov.',c:'np'}:d<1.7?{l:'Polar Cov.',c:'pc'}:{l:'Ionic-like',c:'il'};}

/* ================================================ PROGRESS ================================================ */
let visitedShapes=new Set();
function markVisited(k){visitedShapes.add(k);updateHomeProgress();updateProgressTracker();}
function updateHomeProgress(){
  const n=visitedShapes.size,total=SHAPE_ORDER.length;
  const el=document.getElementById('homeProgressFill'),txt=document.getElementById('homeProgressTxt');
  if(el)el.style.width=(n/total*100)+'%';if(txt)txt.textContent=n+'/'+total;
}
function updateProgressTracker(){
  const pt=document.getElementById('progressTracker');if(!pt)return;
  pt.innerHTML=SHAPE_ORDER.map(k=>{const d=VSEPR_DATA[k],done=visitedShapes.has(k);
    return`<div class="pt-item ${done?'visited':''}" onclick="showPage('learn');selectShape('${k}')"><div class="pt-check">${done?'✓':''}</div><div class="pt-info"><div class="pt-axe">${d.axe}</div><div class="pt-name">${d.name}</div></div></div>`;
  }).join('');
}

/* ================================================ NAVIGATION ================================================ */
let currentPage='home';
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l=>l.classList.remove('active'));
  const pg=document.getElementById('page-'+id);if(pg){pg.classList.add('active');currentPage=id;}
  const lk=document.querySelector('[data-page="'+id+'"]');if(lk)lk.classList.add('active');
  document.getElementById('navLinks').classList.remove('open');
  if(id==='learn')initLearn();if(id==='build')initBuild();if(id==='compare')initCompare();
  if(id==='flashcard')initFlashcard();if(id==='puzzle')initPuzzle();
  if(id==='molecules')initMolecules();if(id==='realmol')initRealMol();
  if(id==='certificate')initCertificate();
  if(id==='home'){updateHomeProgress();updateProgressTracker();}
  window.scrollTo(0,0);
}
document.querySelectorAll('.nav-link').forEach(l=>l.addEventListener('click',e=>{e.preventDefault();showPage(l.dataset.page);}));
document.getElementById('hamburger').addEventListener('click',()=>document.getElementById('navLinks').classList.toggle('open'));

/* ================================================ THREE.JS UTILS ================================================ */
function createRenderer(canvas,bg){
  const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});
  r.setPixelRatio(Math.min(window.devicePixelRatio,2));r.setClearColor(bg||0x0d0d2b);return r;
}
function createScene(){
  const s=new THREE.Scene();s.add(new THREE.AmbientLight(0xffffff,0.55));
  const d1=new THREE.DirectionalLight(0xffffff,0.85);d1.position.set(5,10,7);s.add(d1);
  const d2=new THREE.DirectionalLight(0x8ecfff,0.35);d2.position.set(-5,-5,-7);s.add(d2);return s;
}
function sphere(r,color){return new THREE.Mesh(new THREE.SphereGeometry(r,32,32),new THREE.MeshPhongMaterial({color,shininess:80}));}

/* Bond rendering: order 1/2/3 as parallel cylinders */
function makeBond(posA,posB,order,color){
  const g=new THREE.Group();color=color||0x7dd3fc;
  const dir=new THREE.Vector3().subVectors(posB,posA),len=dir.length(),ndir=dir.clone().normalize();
  let perp=new THREE.Vector3(ndir.y,-ndir.x,0);if(perp.length()<0.01)perp.set(ndir.z,0,-ndir.x);perp.normalize();
  const offsets=order===1?[0]:order===2?[-0.11,0.11]:[-0.18,0,0.18];
  const rad=order===1?0.09:0.07;
  offsets.forEach(off=>{
    const pA=posA.clone().add(perp.clone().multiplyScalar(off));
    const pB=posB.clone().add(perp.clone().multiplyScalar(off));
    const mid=pA.clone().add(pB).multiplyScalar(0.5);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,len,14),new THREE.MeshPhongMaterial({color,shininess:60}));
    m.position.copy(mid);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),ndir);g.add(m);
  });return g;
}
function lonePairCloud(pos){
  const m=new THREE.Mesh(new THREE.SphereGeometry(0.38,20,20),new THREE.MeshPhongMaterial({color:0xc4b5fd,transparent:true,opacity:0.45}));
  m.position.set(pos[0]*1.35,pos[1]*1.35,pos[2]*1.35);m.scale.set(1.4,0.9,1.4);return m;
}
function makeLabel(text,pos,color,sc){
  const c=document.createElement('canvas');c.width=128;c.height=64;const ctx=c.getContext('2d');
  ctx.fillStyle=color||'#ffffff';ctx.font='bold 28px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,64,32);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true}));
  const s=sc||0.55;sp.scale.set(s*2,s,1);sp.position.set(pos[0]*1.6,pos[1]*1.6+0.35,pos[2]*1.6);return sp;
}
function makeArrow(from,to,color){
  const g=new THREE.Group(),dir=new THREE.Vector3().subVectors(to,from),len=dir.length();if(len<0.01)return g;
  const ndir=dir.clone().normalize(),mid=from.clone().add(to).multiplyScalar(0.5);
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,len*0.72,14),new THREE.MeshPhongMaterial({color}));
  sh.position.copy(mid);sh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),ndir);g.add(sh);
  const hd=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.38,14),new THREE.MeshPhongMaterial({color}));
  hd.position.copy(to);hd.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),ndir);g.add(hd);return g;
}
/* Shape Guide wireframe */
function buildShapeGuide(data){
  const g=new THREE.Group();
  const mat=new THREE.LineBasicMaterial({color:0x7dd3fc,transparent:true,opacity:0.22});
  const pts=data.positions.map(p=>new THREE.Vector3(...p));
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([pts[i],pts[j]]),mat));
  }
  const edges=new THREE.EdgesGeometry(new THREE.SphereGeometry(2.4,8,6));
  g.add(new THREE.LineSegments(edges,new THREE.LineBasicMaterial({color:0x818cf8,transparent:true,opacity:0.08})));
  return g;
}
/* Auto-fit camera */
function fitCamera(group,cam,controls){
  const box=new THREE.Box3().setFromObject(group);
  const size=box.getSize(new THREE.Vector3()),maxDim=Math.max(size.x,size.y,size.z);
  const fov=cam.fov*(Math.PI/180);let dist=maxDim/(2*Math.tan(fov/2));dist=Math.max(dist*1.6,4);
  const center=box.getCenter(new THREE.Vector3());
  cam.position.set(center.x,center.y,center.z+dist);cam.lookAt(center);
  if(controls){controls.target.copy(center);controls.update();}
}
/* Build VSEPR group */
function buildVSEPRGroup(data,showLP,showAngle,showGuide){
  const group=new THREE.Group(),ctr=new THREE.Vector3(0,0,0);
  group.add(sphere(0.42,0x1e40af));group.add(makeLabel('A',[0,0.5,0]));
  data.positions.forEach((pos,i)=>{
    const v=new THREE.Vector3(...pos);const ax=sphere(0.32,0x22c55e);ax.position.copy(v);group.add(ax);
    group.add(makeBond(ctr,v,1,0x93c5fd));group.add(makeLabel('X',pos,'#86efac'));
    if(showAngle&&i===1&&data.positions.length>1){
      const v0=new THREE.Vector3(...data.positions[0]).normalize().multiplyScalar(1.2),v1=v.clone().normalize().multiplyScalar(1.2);
      const pp=[];for(let t=0;t<=20;t++)pp.push(new THREE.Vector3().lerpVectors(v0,v1,t/20).normalize().multiplyScalar(1.2));
      group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pp),new THREE.LineBasicMaterial({color:0xfbbf24})));
    }
  });
  if(showLP)data.lpPositions.forEach(pos=>{group.add(lonePairCloud(pos));group.add(makeLabel('E',[pos[0]*1.6,pos[1]*1.6+0.35,pos[2]*1.6],'#c084fc'));});
  if(showGuide)group.add(buildShapeGuide(data));return group;
}
/* Build Real Molecule group */
function buildRealMolGroup(mol,showLP,showBond){
  const group=new THREE.Group();
  mol.atoms.forEach(at=>{
    const s=sphere(at.r*1.55,getAtomColor(at.sym));s.position.set(...at.pos);group.add(s);
    const lbl=new THREE.Sprite(new THREE.SpriteMaterial({map:makeAtomTex(at.sym,getAtomCSS(at.sym)),transparent:true}));
    lbl.scale.set(0.7,0.35,1);lbl.position.set(at.pos[0],at.pos[1]+at.r*1.55+0.2,at.pos[2]);group.add(lbl);
  });
  if(showBond)mol.bonds.forEach(b=>{
    const pA=new THREE.Vector3(...mol.atoms[b.a].pos),pB=new THREE.Vector3(...mol.atoms[b.b].pos);
    group.add(makeBond(pA,pB,b.order||1,0x7dd3fc));
  });
  if(showLP&&mol.lpPositions)mol.lpPositions.forEach(p=>group.add(lonePairCloud(p)));
  return group;
}
function makeAtomTex(sym,css){
  const c=document.createElement('canvas');c.width=128;c.height=64;const ctx=c.getContext('2d');
  ctx.fillStyle=css||'#fff';ctx.font='bold 28px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(sym,64,32);
  return new THREE.CanvasTexture(c);
}

/* ================================================ HERO CANVAS ================================================ */
let heroRenderer,heroScene,heroCam,heroGroup;
function initHeroCanvas(){
  const canvas=document.getElementById('heroCanvas');if(!canvas)return;
  const w=canvas.parentElement.clientWidth||400,h=canvas.parentElement.clientHeight||340;
  heroRenderer=createRenderer(canvas,0x0a0a2e);heroScene=createScene();heroCam=new THREE.PerspectiveCamera(45,w/h,0.1,100);
  heroCam.position.set(0,0,7);heroGroup=buildVSEPRGroup(VSEPR_DATA.AX4,false,false,false);heroScene.add(heroGroup);
  heroRenderer.setSize(w,h);
  (function anim(){requestAnimationFrame(anim);let t=Date.now()*0.001;
    if(heroGroup){heroGroup.rotation.y=t;heroGroup.rotation.x=Math.sin(t*0.3)*0.3;}
    if(heroRenderer)heroRenderer.render(heroScene,heroCam);})();
}

/* ================================================ LEARN PAGE ================================================ */
let learnRenderer,learnScene,learnCam,learnControls,learnGroup;
let currentShape='AX2',showLP=true,showAngle=false,autoRotate=false,showGuide=false;
let learnInited=false;
function initLearn(){
  if(learnInited)return;learnInited=true;
  const sel=document.getElementById('shapeSelector');
  SHAPE_ORDER.forEach(k=>{const d=VSEPR_DATA[k],btn=document.createElement('button');
    btn.className='shape-btn'+(k===currentShape?' active':'');btn.textContent=d.axe+' '+d.name;
    btn.onclick=()=>selectShape(k);btn.id='shapeBtn-'+k;sel.appendChild(btn);});
  const canvas=document.getElementById('mainCanvas');
  learnRenderer=createRenderer(canvas);learnScene=createScene();
  const w=canvas.parentElement.clientWidth||600,h=canvas.parentElement.clientHeight||400;
  learnRenderer.setSize(w,h);learnCam=new THREE.PerspectiveCamera(45,w/h,0.1,100);learnCam.position.set(0,0,8);
  learnControls=new THREE.OrbitControls(learnCam,learnRenderer.domElement);learnControls.enableDamping=true;learnControls.dampingFactor=0.08;
  loadShape(currentShape);
  (function anim(){requestAnimationFrame(anim);if(learnControls)learnControls.update();
    if(autoRotate&&learnGroup)learnGroup.rotation.y+=0.01;if(learnRenderer)learnRenderer.render(learnScene,learnCam);})();
  new ResizeObserver(()=>{const c=document.getElementById('mainCanvas');if(!c||!learnRenderer)return;
    learnRenderer.setSize(c.parentElement.clientWidth,c.parentElement.clientHeight);
    learnCam.aspect=c.parentElement.clientWidth/c.parentElement.clientHeight;learnCam.updateProjectionMatrix();
  }).observe(document.getElementById('mainCanvas').parentElement);
}
function selectShape(k){currentShape=k;document.querySelectorAll('.shape-btn').forEach(b=>b.classList.remove('active'));
  const btn=document.getElementById('shapeBtn-'+k);if(btn)btn.classList.add('active');loadShape(k);markVisited(k);}
function row(label,val){return`<div class="info-row"><span class="info-label">${label}</span><span>${val}</span></div>`;}
function loadShape(k){
  if(!learnScene)return;const d=VSEPR_DATA[k];if(!d)return;
  if(learnGroup)learnScene.remove(learnGroup);
  learnGroup=buildVSEPRGroup(d,showLP,showAngle,showGuide);learnScene.add(learnGroup);
  document.getElementById('viewerTitle').textContent=d.axe+' – '+d.name+' ('+d.nameThai+')';
  const badge=document.getElementById('polarityBadge');badge.textContent=d.polar?'⚡ Polar (มีขั้ว)':'⚪ Nonpolar (ไม่มีขั้ว)';badge.className='polarity-badge '+(d.polar?'polar':'nonpolar');
  document.getElementById('infoCard').innerHTML=`<h3>${d.axe} – ${d.name} <small style="font-weight:400;color:var(--text-muted)">${d.nameThai}</small></h3>
    ${row('AXE Formula','<span class="info-tag">'+d.axe+'</span>')}
    ${row('คู่ร่วมพันธะ (BP)','<span class="info-val highlight">'+d.bp+'</span>')}
    ${row('คู่โดดเดี่ยว (LP)','<span class="info-val highlight">'+d.lp+'</span>')}
    ${row('Steric Number','<span class="info-val">'+d.sn+'</span>')}
    ${row('Electron Geometry','<span class="info-tag">'+d.electronGeom+'</span>')}
    ${row('Molecular Geometry','<span class="info-tag" style="background:#f0fdf4;color:#065f46">'+d.molecularGeom+' ('+d.nameThai+')</span>')}
    ${row('มุมพันธะ','<strong>'+d.bondAngle+'</strong>')}
    ${row('ตัวอย่างโมเลกุล',d.examples.map(e=>'<span class="info-tag">'+e+'</span>').join(''))}`;
  document.getElementById('polarityCard').innerHTML=`<h4>⚡ ขั้วโมเลกุล</h4><div class="dipole-indicator">${d.polar?'🔴 มีขั้ว (Polar)':'🟢 ไม่มีขั้ว (Nonpolar)'}</div><p style="margin-top:8px">${d.polarReason}</p>`;
  document.getElementById('explainBox').innerHTML=`<h4>🧠 คำอธิบาย</h4><p>${d.description}</p><br>
    <p><strong>Electron Geometry</strong> = ${d.electronGeom} (นับ BP+LP = ${d.sn} กลุ่ม)</p>
    <p><strong>Molecular Geometry</strong> = ${d.molecularGeom} (นับเฉพาะอะตอม ${d.bp} ตำแหน่ง)</p>
    ${d.lp>0?'<p>⚠️ คู่โดดเดี่ยว '+d.lp+' คู่ผลักพันธะให้แคบลงจากค่าอุดมคติ</p>':'<p>✅ ไม่มีคู่โดดเดี่ยว รูปร่างโมเลกุลตรงกับ Electron Geometry</p>'}`;
}
function resetView(){if(learnCam)learnCam.position.set(0,0,8);if(learnControls)learnControls.reset();}
function toggleLonePair(){showLP=!showLP;document.getElementById('btnLP').classList.toggle('active',showLP);loadShape(currentShape);}
function toggleAngle(){showAngle=!showAngle;document.getElementById('btnAngle').classList.toggle('active',showAngle);loadShape(currentShape);}
function toggleAutoRotate(){autoRotate=!autoRotate;document.getElementById('btnRotate').classList.toggle('active',autoRotate);}
function toggleShapeGuide(){showGuide=!showGuide;document.getElementById('btnGuide').classList.toggle('active',showGuide);loadShape(currentShape);}

/* ================================================ BUILD PAGE ================================================ */
let buildRenderer,buildScene,buildCam,buildControls,buildGroup,buildInited=false;
function initBuild(){
  if(buildInited)return;buildInited=true;
  const canvas=document.getElementById('buildCanvas');
  buildRenderer=createRenderer(canvas);buildScene=createScene();
  buildRenderer.setSize(canvas.parentElement.clientWidth||500,canvas.parentElement.clientHeight||400);
  buildCam=new THREE.PerspectiveCamera(45,(canvas.parentElement.clientWidth||500)/(canvas.parentElement.clientHeight||400),0.1,100);buildCam.position.set(0,0,8);
  buildControls=new THREE.OrbitControls(buildCam,buildRenderer.domElement);buildControls.enableDamping=true;buildControls.dampingFactor=0.08;
  (function anim(){requestAnimationFrame(anim);if(buildControls)buildControls.update();if(buildGroup)buildGroup.rotation.y+=0.007;if(buildRenderer)buildRenderer.render(buildScene,buildCam);})();
  updateBuild();
}
function updateBuild(){
  const bp=parseInt(document.getElementById('bpSlider').value),lp=parseInt(document.getElementById('lpSlider').value);
  document.getElementById('bpVal').textContent=bp;document.getElementById('lpVal').textContent=lp;
  const sn=bp+lp,res=document.getElementById('buildResult');
  if(sn>6){res.innerHTML='<div class="build-warn">⚠️ Steric Number '+sn+' เกินขอบเขต VSEPR ม.4</div>';if(buildGroup){buildScene.remove(buildGroup);buildGroup=null;}return;}
  const match=SHAPE_ORDER.find(k=>VSEPR_DATA[k].bp===bp&&VSEPR_DATA[k].lp===lp);
  if(!match){res.innerHTML='<div class="build-warn">⚠️ ไม่พบรูปแบบนี้ใน VSEPR</div>';return;}
  const d=VSEPR_DATA[match];
  res.innerHTML=`<h4>🔬 ผลการสร้างโมเลกุล</h4>${row('AXE Formula','<span class="info-tag">'+d.axe+'</span>')}${row('Steric Number','<strong>'+sn+'</strong>')}${row('Electron Geometry','<span class="info-tag">'+d.electronGeom+'</span>')}${row('Molecular Geometry','<span class="info-tag" style="background:#f0fdf4;color:#065f46">'+d.molecularGeom+' ('+d.nameThai+')</span>')}${row('มุมพันธะ','<strong>'+d.bondAngle+'</strong>')}${row('ขั้วโมเลกุล',d.polar?'<span style="color:#b91c1c;font-weight:700">⚡ มีขั้ว</span>':'<span style="color:#065f46;font-weight:700">⚪ ไม่มีขั้ว</span>')}${row('ตัวอย่าง',d.examples.map(e=>'<span class="info-tag">'+e+'</span>').join(''))}
    <p style="font-size:.8rem;color:var(--text-muted);margin-top:10px">${d.description}</p>`;
  if(buildGroup)buildScene.remove(buildGroup);buildGroup=buildVSEPRGroup(d,true,false,false);buildScene.add(buildGroup);
}

/* ================================================ COMPARE PAGE ================================================ */
let cmpRenderer1,cmpRenderer2,cmpScene1,cmpScene2,cmpCam1,cmpCam2,cmpCtrl1,cmpCtrl2,cmpGroup1,cmpGroup2,cmpInited=false;
function initCompare(){
  if(cmpInited)return;cmpInited=true;
  [document.getElementById('cmp1'),document.getElementById('cmp2')].forEach(sel=>{SHAPE_ORDER.forEach(k=>{const d=VSEPR_DATA[k],opt=document.createElement('option');opt.value=k;opt.textContent=d.axe+' '+d.name;sel.appendChild(opt);});});
  document.getElementById('cmp1').value='AX4';document.getElementById('cmp2').value='AX3E';
  function initCR(id){const c=document.getElementById(id),ren=createRenderer(c,0x0a0a22),sc=createScene();
    const cam=new THREE.PerspectiveCamera(45,1,0.1,100);cam.position.set(0,0,7);
    ren.setSize(c.parentElement.clientWidth||300,c.parentElement.clientHeight||200);cam.aspect=(c.parentElement.clientWidth||300)/(c.parentElement.clientHeight||200);cam.updateProjectionMatrix();
    const ctrl=new THREE.OrbitControls(cam,ren.domElement);ctrl.enableDamping=true;ctrl.dampingFactor=0.08;return{ren,sc,cam,ctrl};}
  const c1=initCR('compareCanvas1'),c2=initCR('compareCanvas2');
  cmpRenderer1=c1.ren;cmpScene1=c1.sc;cmpCam1=c1.cam;cmpCtrl1=c1.ctrl;
  cmpRenderer2=c2.ren;cmpScene2=c2.sc;cmpCam2=c2.cam;cmpCtrl2=c2.ctrl;
  (function anim(){requestAnimationFrame(anim);if(cmpCtrl1)cmpCtrl1.update();if(cmpCtrl2)cmpCtrl2.update();
    if(cmpGroup1)cmpGroup1.rotation.y+=0.008;if(cmpGroup2)cmpGroup2.rotation.y+=0.008;
    if(cmpRenderer1)cmpRenderer1.render(cmpScene1,cmpCam1);if(cmpRenderer2)cmpRenderer2.render(cmpScene2,cmpCam2);})();
  updateCompare();
}
function updateCompare(){
  if(!cmpScene1)return;const k1=document.getElementById('cmp1').value,k2=document.getElementById('cmp2').value;
  const d1=VSEPR_DATA[k1],d2=VSEPR_DATA[k2];
  if(cmpGroup1)cmpScene1.remove(cmpGroup1);if(cmpGroup2)cmpScene2.remove(cmpGroup2);
  cmpGroup1=buildVSEPRGroup(d1,true,false,false);cmpScene1.add(cmpGroup1);
  cmpGroup2=buildVSEPRGroup(d2,true,false,false);cmpScene2.add(cmpGroup2);
  document.getElementById('cmpLabel1').textContent=d1.axe+' '+d1.name;document.getElementById('cmpLabel2').textContent=d2.axe+' '+d2.name;
  document.getElementById('cmpTh1').textContent=d1.axe;document.getElementById('cmpTh2').textContent=d2.axe;
  const fields=[['ชื่อรูปร่าง','molecularGeom'],['ชื่อไทย','nameThai'],['คู่ร่วมพันธะ (BP)','bp'],['คู่โดดเดี่ยว (LP)','lp'],['Steric Number','sn'],['Electron Geometry','electronGeom'],['มุมพันธะ','bondAngle'],['ขั้วโมเลกุล','polar'],['ตัวอย่าง','examples']];
  document.getElementById('compareTbody').innerHTML=fields.map(([lbl,key])=>{
    let v1=Array.isArray(d1[key])?d1[key].join(', '):(typeof d1[key]==='boolean'?(d1[key]?'⚡ มีขั้ว':'⚪ ไม่มีขั้ว'):d1[key]);
    let v2=Array.isArray(d2[key])?d2[key].join(', '):(typeof d2[key]==='boolean'?(d2[key]?'⚡ มีขั้ว':'⚪ ไม่มีขั้ว'):d2[key]);
    const diff=String(v1)!==String(v2)?'style="color:var(--danger);font-weight:700"':'';
    return`<tr><td>${lbl}</td><td>${v1}</td><td ${diff}>${v2}</td></tr>`;}).join('');
  document.getElementById('compareInsight').innerHTML=`<h4>🔍 คำอธิบายเชิงแนวคิด</h4><p>${d1.axe} BP=${d1.bp} LP=${d1.lp} → ${d1.molecularGeom} | ${d2.axe} BP=${d2.bp} LP=${d2.lp} → ${d2.molecularGeom}<br>LP มากกว่าผลักพันธะมากกว่า มุมพันธะแคบลงมากกว่า</p>`;
}
function setPreset(k1,k2){document.getElementById('cmp1').value=k1;document.getElementById('cmp2').value=k2;updateCompare();}

/* ================================================ FLASHCARD ================================================ */
let fcMode='axe2name',fcCards=[...SHAPE_ORDER],fcIndex=0,fcFlipped=false,fcSeen=new Set(),fcInited=false;
let fcRenderer,fcScene,fcCam,fcGroup;
function initFlashcard(){
  if(!fcInited){fcInited=true;const canvas=document.getElementById('fcCanvas');
    if(canvas){fcRenderer=createRenderer(canvas,0x0d0d2b);fcScene=createScene();fcCam=new THREE.PerspectiveCamera(45,4,0.1,100);fcCam.position.set(0,0,5);fcRenderer.setSize(canvas.clientWidth||480,120);fcCam.aspect=(canvas.clientWidth||480)/120;fcCam.updateProjectionMatrix();
      (function anim(){requestAnimationFrame(anim);if(fcGroup)fcGroup.rotation.y+=0.015;if(fcRenderer)fcRenderer.render(fcScene,fcCam);})();}}
  renderFCCard();renderFCTracker();
}
function setFCMode(mode){fcMode=mode;document.querySelectorAll('.fc-mode-btn').forEach(b=>b.classList.remove('active'));
  const map={axe2name:'fcMode1',name2axe:'fcMode2',mol2geom:'fcMode3'};const el=document.getElementById(map[mode]);if(el)el.classList.add('active');
  fcIndex=0;fcFlipped=false;document.getElementById('fcCard').classList.remove('flipped');renderFCCard();}
function renderFCCard(){
  const k=fcCards[fcIndex],d=VSEPR_DATA[k];document.getElementById('fcCounter').textContent=(fcIndex+1)+' / '+fcCards.length;
  if(fcMode==='axe2name'){document.getElementById('fcFrontContent').innerHTML=`<div class="fc-main">${d.axe}</div><div class="fc-sub">รูปร่างโมเลกุลชื่ออะไร?</div>`;
    document.getElementById('fcBackContent').innerHTML=`<div class="fc-answer">🔷 ${d.name}</div><div class="fc-answer" style="font-size:1rem;color:var(--secondary)">${d.nameThai}</div><div class="fc-details">BP=${d.bp} | LP=${d.lp} | SN=${d.sn}<br>Electron Geom: ${d.electronGeom}<br>มุมพันธะ: ${d.bondAngle}<br>ตัวอย่าง: ${d.examples.join(', ')}</div>`;}
  else if(fcMode==='name2axe'){document.getElementById('fcFrontContent').innerHTML=`<div class="fc-main">${d.name}</div><div class="fc-sub">${d.nameThai} — AXE Formula คืออะไร?</div>`;
    document.getElementById('fcBackContent').innerHTML=`<div class="fc-answer">📝 ${d.axe}</div><div class="fc-details">BP=${d.bp} | LP=${d.lp} | SN=${d.sn}<br>Electron Geom: ${d.electronGeom}<br>มุมพันธะ: ${d.bondAngle}</div>`;}
  else{const mol=d.examples[0];document.getElementById('fcFrontContent').innerHTML=`<div class="fc-main">${mol}</div><div class="fc-sub">โมเลกุลนี้มีรูปร่างแบบใด?</div>`;
    document.getElementById('fcBackContent').innerHTML=`<div class="fc-answer">🔷 ${d.molecularGeom}</div><div class="fc-answer" style="font-size:.95rem">${d.nameThai} (${d.axe})</div><div class="fc-details">มุมพันธะ: ${d.bondAngle}<br>${d.polar?'⚡ มีขั้ว (Polar)':'⚪ ไม่มีขั้ว (Nonpolar)'}</div>`;}
  if(fcRenderer&&fcScene){if(fcGroup)fcScene.remove(fcGroup);fcGroup=buildVSEPRGroup(d,true,false,false);fcGroup.scale.set(0.65,0.65,0.65);fcScene.add(fcGroup);}
  fcSeen.add(k);renderFCTracker();
}
function flipCard(){fcFlipped=!fcFlipped;document.getElementById('fcCard').classList.toggle('flipped',fcFlipped);}
function fcNext(){fcFlipped=false;document.getElementById('fcCard').classList.remove('flipped');fcIndex=(fcIndex+1)%fcCards.length;renderFCCard();}
function fcPrev(){fcFlipped=false;document.getElementById('fcCard').classList.remove('flipped');fcIndex=(fcIndex-1+fcCards.length)%fcCards.length;renderFCCard();}
function fcShuffle(){fcFlipped=false;document.getElementById('fcCard').classList.remove('flipped');
  for(let i=fcCards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[fcCards[i],fcCards[j]]=[fcCards[j],fcCards[i]];}fcIndex=0;renderFCCard();}
function renderFCTracker(){const tr=document.getElementById('fcTracker');if(!tr)return;
  tr.innerHTML=fcCards.map((k,i)=>`<div class="fc-dot ${i===fcIndex?'current':''} ${fcSeen.has(k)?'seen':''}" onclick="fcJump(${i})" title="${VSEPR_DATA[k].axe}"></div>`).join('');}
function fcJump(i){fcFlipped=false;document.getElementById('fcCard').classList.remove('flipped');fcIndex=i;renderFCCard();}

/* ================================================ PUZZLE — Tap-to-place ================================================ */
const PUZZLE_LIST=[
  {mol:'NH\u2083',key:'AX3E',desc:'N \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a H 3 \u0e2d\u0e30\u0e15\u0e2d\u0e21'},
  {mol:'H\u2082O',key:'AX2E2',desc:'O \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a H 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21'},
  {mol:'BF\u2083',key:'AX3',desc:'B \u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 3 \u0e2d\u0e30\u0e15\u0e2d\u0e21'},
  {mol:'CH\u2084',key:'AX4',desc:'C \u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a H 4 \u0e2d\u0e30\u0e15\u0e2d\u0e21'},
  {mol:'PCl\u2085',key:'AX5',desc:'P \u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a Cl 5 \u0e2d\u0e30\u0e15\u0e2d\u0e21'},
  {mol:'SF\u2084',key:'AX4E',desc:'S \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 4 \u0e2d\u0e30\u0e15\u0e2d\u0e21'},
  {mol:'XeF\u2082',key:'AX2E3',desc:'Xe \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 3 \u0e04\u0e39\u0e48 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21'},
  {mol:'ClF\u2083',key:'AX3E2',desc:'Cl \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 3 \u0e2d\u0e30\u0e15\u0e2d\u0e21'},
  {mol:'XeF\u2084',key:'AX4E2',desc:'Xe \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 4 \u0e2d\u0e30\u0e15\u0e2d\u0e21'},
  {mol:'SO\u2082',key:'AX2E',desc:'S \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a O 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21'}
];
let puzzleIndex=0,puzzleScore=0,puzzleStreak=0,puzzleInited=false;
let puzzleRenderer,puzzleScene,puzzleCam,puzzleOrbit,puzzleGroup;
let pzSlotState={},pzSelected=null;
function initPuzzle(){
  if(!puzzleInited){puzzleInited=true;const canvas=document.getElementById('puzzleCanvas');
    if(canvas){puzzleRenderer=createRenderer(canvas);puzzleScene=createScene();puzzleCam=new THREE.PerspectiveCamera(45,1,0.1,100);puzzleCam.position.set(0,0,7);
      puzzleRenderer.setSize(canvas.parentElement.clientWidth||300,canvas.parentElement.clientHeight||280);puzzleCam.aspect=(canvas.parentElement.clientWidth||300)/(canvas.parentElement.clientHeight||280);puzzleCam.updateProjectionMatrix();
      puzzleOrbit=new THREE.OrbitControls(puzzleCam,puzzleRenderer.domElement);puzzleOrbit.enableDamping=true;
      (function anim(){requestAnimationFrame(anim);if(puzzleOrbit)puzzleOrbit.update();if(puzzleGroup)puzzleGroup.rotation.y+=0.01;if(puzzleRenderer)puzzleRenderer.render(puzzleScene,puzzleCam);})();}}
  loadPuzzle(puzzleIndex);
}
function loadPuzzle(idx){
  const pz=PUZZLE_LIST[idx%PUZZLE_LIST.length],d=VSEPR_DATA[pz.key];
  pzSlotState={};pzSelected=null;
  document.getElementById('puzzleTitle').textContent='โจทย์: '+pz.mol;
  document.getElementById('puzzleDesc').textContent=pz.desc;
  document.getElementById('puzzleMolName').textContent=pz.mol;
  document.getElementById('pzFeedback').style.display='none';
  renderPzSlots(d);renderPzPieces();
  if(puzzleGroup&&puzzleScene){puzzleScene.remove(puzzleGroup);puzzleGroup=null;}
  document.getElementById('puzzleScore').textContent=puzzleScore;
  document.getElementById('puzzleStreak').textContent=puzzleStreak;
}
function renderPzSlots(d){
  let html='';
  for(let i=1;i<=Math.max(d.bp,2);i++)html+=`<div class="pz-slot bp-slot" id="pzslot-bp${i}" onclick="pzTapSlot('bp${i}')"><span class="slot-label">Bond ${i}</span><span class="slot-fill" id="pzfill-bp${i}"></span></div>`;
  for(let i=1;i<=Math.max(d.lp,2);i++)html+=`<div class="pz-slot lp-slot" id="pzslot-lp${i}" onclick="pzTapSlot('lp${i}')"><span class="slot-label">Lone ${i}</span><span class="slot-fill" id="pzfill-lp${i}"></span></div>`;
  document.getElementById('puzzleDropZone').innerHTML=html;
}
function renderPzPieces(){
  document.getElementById('pzPieces').innerHTML=`<button class="pz-piece bp-piece" onclick="pzSelectPiece('bp')" id="pzpiece-bp">🔗 คู่ร่วมพันธะ (Bond Pair)</button><button class="pz-piece lp-piece" onclick="pzSelectPiece('lp')" id="pzpiece-lp">☁️ คู่โดดเดี่ยว (Lone Pair)</button>`;
}
function pzSelectPiece(type){pzSelected=pzSelected===type?null:type;document.querySelectorAll('.pz-piece').forEach(p=>p.classList.remove('selected'));if(pzSelected)document.getElementById('pzpiece-'+pzSelected).classList.add('selected');}
function pzTapSlot(slotKey){
  if(!pzSelected){if(pzSlotState[slotKey]){pzSlotState[slotKey]=null;updateSlotDisplay(slotKey,null);}return;}
  pzSlotState[slotKey]=pzSelected;updateSlotDisplay(slotKey,pzSelected);
}
function updateSlotDisplay(slotKey,type){
  const slot=document.getElementById('pzslot-'+slotKey),fill=document.getElementById('pzfill-'+slotKey);if(!slot||!fill)return;
  slot.classList.remove('filled-bp','filled-lp');fill.textContent='';
  if(type==='bp'){slot.classList.add('filled-bp');fill.textContent='🔗';}
  else if(type==='lp'){slot.classList.add('filled-lp');fill.textContent='☁️';}
}
function checkPuzzle(){
  const pz=PUZZLE_LIST[puzzleIndex%PUZZLE_LIST.length],d=VSEPR_DATA[pz.key];
  let bpCount=0,lpCount=0;Object.values(pzSlotState).forEach(v=>{if(v==='bp')bpCount++;if(v==='lp')lpCount++;});
  const fb=document.getElementById('pzFeedback');fb.style.display='block';
  if(bpCount===d.bp&&lpCount===d.lp){
    puzzleScore+=20+puzzleStreak*5;puzzleStreak++;
    document.getElementById('puzzleScore').textContent=puzzleScore;document.getElementById('puzzleStreak').textContent=puzzleStreak;
    fb.className='puzzle-feedback correct';fb.textContent='✅ ถูกต้อง! BP='+d.bp+' LP='+d.lp+' → '+d.molecularGeom+' ('+d.nameThai+') +'+( 20+(puzzleStreak-1)*5)+' คะแนน';
    if(puzzleGroup)puzzleScene.remove(puzzleGroup);puzzleGroup=buildVSEPRGroup(d,true,false,false);puzzleScene.add(puzzleGroup);
  }else{puzzleStreak=0;document.getElementById('puzzleStreak').textContent=0;fb.className='puzzle-feedback wrong';fb.textContent='❌ ยังไม่ถูก คำตอบที่ถูก: Bond Pair='+d.bp+', Lone Pair='+d.lp+' ('+d.axe+')';}
}
function resetPuzzleSlots(){
  pzSlotState={};pzSelected=null;
  document.querySelectorAll('.pz-slot').forEach(s=>s.classList.remove('filled-bp','filled-lp'));
  document.querySelectorAll('.slot-fill').forEach(f=>{f.textContent='';});
  document.querySelectorAll('.pz-piece').forEach(p=>p.classList.remove('selected'));
  document.getElementById('pzFeedback').style.display='none';
  if(puzzleGroup&&puzzleScene){puzzleScene.remove(puzzleGroup);puzzleGroup=null;}
}
function nextPuzzle(){puzzleIndex=(puzzleIndex+1)%PUZZLE_LIST.length;loadPuzzle(puzzleIndex);}

/* ================================================ QUIZ — SVG visuals + Step hints + 50 questions ================================================ */
function makeAXESvg(bp,lp){
  const cx=60,cy=60,r=38,total=bp+lp;const pts=[];
  for(let i=0;i<total;i++){const ang=(i/total)*2*Math.PI-Math.PI/2;pts.push([cx+r*Math.cos(ang),cy+r*Math.sin(ang)]);}
  let lines='',atoms='';
  pts.forEach((p,i)=>{
    lines+=`<line x1="${cx}" y1="${cy}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="#7dd3fc" stroke-width="2"/>`;
    if(i<bp)atoms+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="10" fill="#22c55e"/><text x="${p[0].toFixed(1)}" y="${(p[1]+4).toFixed(1)}" text-anchor="middle" fill="white" font-size="8" font-weight="bold">X</text>`;
    else atoms+=`<ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="14" ry="9" fill="#c4b5fd" opacity="0.65"/><text x="${p[0].toFixed(1)}" y="${(p[1]+3).toFixed(1)}" text-anchor="middle" fill="#7c3aed" font-size="7" font-weight="bold">LP</text>`;
  });
  return`<svg width="120" height="120" viewBox="0 0 120 120"><circle cx="${cx}" cy="${cy}" r="10" fill="#1e40af"/><text x="${cx}" y="${cy+4}" text-anchor="middle" fill="white" font-size="9" font-weight="bold">A</text>${lines}${atoms}</svg>`;
}
function makeMolSvg(formula){
  const MAP={
    'CO\u2082':'<svg width="160" height="60" viewBox="0 0 160 60"><circle cx="20" cy="30" r="14" fill="#ff2010"/><text x="20" y="35" text-anchor="middle" fill="white" font-size="10" font-weight="bold">O</text><line x1="34" y1="26" x2="56" y2="26" stroke="#7dd3fc" stroke-width="2"/><line x1="34" y1="34" x2="56" y2="34" stroke="#7dd3fc" stroke-width="2"/><circle cx="70" cy="30" r="14" fill="#606060"/><text x="70" y="35" text-anchor="middle" fill="white" font-size="10" font-weight="bold">C</text><line x1="84" y1="26" x2="106" y2="26" stroke="#7dd3fc" stroke-width="2"/><line x1="84" y1="34" x2="106" y2="34" stroke="#7dd3fc" stroke-width="2"/><circle cx="120" cy="30" r="14" fill="#ff2010"/><text x="120" y="35" text-anchor="middle" fill="white" font-size="10" font-weight="bold">O</text><text x="70" y="56" text-anchor="middle" fill="#64748b" font-size="9">O=C=O (Linear)</text></svg>',
    'H\u2082O':'<svg width="120" height="80" viewBox="0 0 120 80"><circle cx="60" cy="24" r="14" fill="#ff2010"/><text x="60" y="29" text-anchor="middle" fill="white" font-size="10" font-weight="bold">O</text><line x1="50" y1="36" x2="28" y2="56" stroke="#7dd3fc" stroke-width="2"/><circle cx="20" cy="62" r="11" fill="#e2e8f0"/><text x="20" y="66" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">H</text><line x1="70" y1="36" x2="92" y2="56" stroke="#7dd3fc" stroke-width="2"/><circle cx="100" cy="62" r="11" fill="#e2e8f0"/><text x="100" y="66" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">H</text><text x="60" y="78" text-anchor="middle" fill="#64748b" font-size="9">~104.5\u00b0</text></svg>',
    'NH\u2083':'<svg width="120" height="90" viewBox="0 0 120 90"><circle cx="60" cy="18" r="14" fill="#3050f8"/><text x="60" y="23" text-anchor="middle" fill="white" font-size="10" font-weight="bold">N</text><ellipse cx="60" cy="4" rx="12" ry="6" fill="#c4b5fd" opacity="0.65"/><line x1="50" y1="30" x2="30" y2="54" stroke="#7dd3fc" stroke-width="2"/><circle cx="22" cy="62" r="11" fill="#e2e8f0"/><text x="22" y="66" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">H</text><line x1="60" y1="32" x2="60" y2="56" stroke="#7dd3fc" stroke-width="2"/><circle cx="60" cy="65" r="11" fill="#e2e8f0"/><text x="60" y="69" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">H</text><line x1="70" y1="30" x2="90" y2="54" stroke="#7dd3fc" stroke-width="2"/><circle cx="98" cy="62" r="11" fill="#e2e8f0"/><text x="98" y="66" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">H</text><text x="60" y="82" text-anchor="middle" fill="#64748b" font-size="9">~107\u00b0</text></svg>',
    'CH\u2084':'<svg width="120" height="90" viewBox="0 0 120 90"><circle cx="60" cy="44" r="14" fill="#606060"/><text x="60" y="49" text-anchor="middle" fill="white" font-size="10" font-weight="bold">C</text><line x1="60" y1="30" x2="60" y2="12" stroke="#7dd3fc" stroke-width="2"/><circle cx="60" cy="7" r="10" fill="#e2e8f0"/><text x="60" y="11" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">H</text><line x1="46" y1="44" x2="22" y2="44" stroke="#7dd3fc" stroke-width="2"/><circle cx="14" cy="44" r="10" fill="#e2e8f0"/><text x="14" y="48" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">H</text><line x1="74" y1="44" x2="98" y2="44" stroke="#7dd3fc" stroke-width="2"/><circle cx="106" cy="44" r="10" fill="#e2e8f0"/><text x="106" y="48" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">H</text><line x1="60" y1="58" x2="60" y2="76" stroke="#7dd3fc" stroke-width="2"/><circle cx="60" cy="82" r="10" fill="#e2e8f0"/><text x="60" y="86" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">H</text><text x="60" y="98" text-anchor="middle" fill="#64748b" font-size="8">109.5\u00b0</text></svg>',
    'BF\u2083':'<svg width="120" height="90" viewBox="0 0 120 90"><circle cx="60" cy="40" r="14" fill="#fda4af"/><text x="60" y="45" text-anchor="middle" fill="#1e293b" font-size="10" font-weight="bold">B</text><line x1="60" y1="26" x2="60" y2="8" stroke="#7dd3fc" stroke-width="2"/><circle cx="60" cy="4" r="10" fill="#86efac"/><text x="60" y="8" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">F</text><line x1="47" y1="48" x2="24" y2="66" stroke="#7dd3fc" stroke-width="2"/><circle cx="17" cy="72" r="10" fill="#86efac"/><text x="17" y="76" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">F</text><line x1="73" y1="48" x2="96" y2="66" stroke="#7dd3fc" stroke-width="2"/><circle cx="103" cy="72" r="10" fill="#86efac"/><text x="103" y="76" text-anchor="middle" fill="#1e293b" font-size="9" font-weight="bold">F</text><text x="60" y="88" text-anchor="middle" fill="#64748b" font-size="9">120\u00b0</text></svg>',
    'SO\u2082':'<svg width="120" height="80" viewBox="0 0 120 80"><circle cx="60" cy="40" r="14" fill="#facc15"/><text x="60" y="45" text-anchor="middle" fill="#1e293b" font-size="10" font-weight="bold">S</text><ellipse cx="60" cy="62" rx="12" ry="7" fill="#c4b5fd" opacity="0.65"/><line x1="47" y1="33" x2="24" y2="16" stroke="#7dd3fc" stroke-width="2"/><line x1="47" y1="28" x2="22" y2="12" stroke="#7dd3fc" stroke-width="2"/><circle cx="15" cy="10" r="13" fill="#ff2010"/><text x="15" y="15" text-anchor="middle" fill="white" font-size="10" font-weight="bold">O</text><line x1="73" y1="33" x2="96" y2="16" stroke="#7dd3fc" stroke-width="2"/><line x1="73" y1="28" x2="98" y2="12" stroke="#7dd3fc" stroke-width="2"/><circle cx="105" cy="10" r="13" fill="#ff2010"/><text x="105" y="15" text-anchor="middle" fill="white" font-size="10" font-weight="bold">O</text><text x="60" y="76" text-anchor="middle" fill="#64748b" font-size="9">~118\u00b0 Bent</text></svg>'
  };
  return MAP[formula]||`<svg width="80" height="50" viewBox="0 0 80 50"><text x="40" y="30" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">${formula}</text></svg>`;
}

const QUESTIONS=[
  {q:'AX\u2084 มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(4,0),opts:['Tetrahedral','Linear','Trigonal Planar','Bent'],ans:0,explain:'AX\u2084: BP=4 LP=0 SN=4 \u2192 Tetrahedral (\u0e17\u0e23\u0e07\u0e2a\u0e35\u0e48\u0e2b\u0e19\u0e49\u0e32) \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30 109.5\u00b0',hints:['\u0e19\u0e31\u0e1a X = Bond Pair = 4','\u0e19\u0e31\u0e1a E = Lone Pair = 0','SN = 4+0 = 4','SN=4 \u0e44\u0e21\u0e48\u0e21\u0e35 LP \u2192 Tetrahedral','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u2192 Molecular Geom = Tetrahedral']},
  {q:'AX\u2083 มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(3,0),opts:['Trigonal Planar','Linear','Tetrahedral','Bent'],ans:0,explain:'AX\u2083: BP=3 LP=0 SN=3 \u2192 Trigonal Planar \u0e21\u0e38\u0e21 120\u00b0',hints:['\u0e19\u0e31\u0e1a X = Bond Pair = 3','\u0e19\u0e31\u0e1a E = Lone Pair = 0','SN = 3+0 = 3','SN=3 \u0e44\u0e21\u0e48\u0e21\u0e35 LP \u2192 Electron Geom = Trigonal Planar','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u2192 Molecular Geom = Trigonal Planar']},
  {q:'AX\u2082E มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(2,1),opts:['Bent (~118\u00b0)','Linear','Trigonal Planar','Tetrahedral'],ans:0,explain:'AX\u2082E: BP=2 LP=1 SN=3 \u2192 Electron Geom=Trigonal Planar \u0e41\u0e15\u0e48 Molecular Geom=Bent (~118\u00b0)',hints:['\u0e19\u0e31\u0e1a X=2 E=1','SN = 2+1 = 3','SN=3 \u2192 Electron Geometry = Trigonal Planar','\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48 \u0e15\u0e31\u0e14\u0e2d\u0e2d\u0e01 \u2192 \u0e40\u0e2b\u0e25\u0e37\u0e2d 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21','\u0e2d\u0e30\u0e15\u0e2d\u0e21 2 \u0e42\u0e14\u0e22\u0e07\u0e2d \u2192 Bent']},
  {q:'AX\u2083E มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(3,1),opts:['Trigonal Pyramidal','Tetrahedral','Trigonal Planar','Bent'],ans:0,explain:'AX\u2083E: BP=3 LP=1 SN=4 \u2192 Electron Geom=Tetrahedral \u0e41\u0e15\u0e48 Molecular Geom=Trigonal Pyramidal (~107\u00b0)',hints:['\u0e19\u0e31\u0e1a X=3 E=1','SN = 3+1 = 4','SN=4 \u2192 Electron Geometry = Tetrahedral','\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48 \u0e15\u0e31\u0e14\u0e2d\u0e2d\u0e01 \u2192 \u0e40\u0e2b\u0e25\u0e37\u0e2d 3 \u0e2d\u0e30\u0e15\u0e2d\u0e21','\u0e2a\u0e32\u0e21\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e40\u0e1b\u0e47\u0e19\u0e1e\u0e35\u0e23\u0e30\u0e21\u0e34\u0e14 \u2192 Trigonal Pyramidal']},
  {q:'AX\u2082E\u2082 มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(2,2),opts:['Bent (~104.5\u00b0)','Linear','Trigonal Planar','Tetrahedral'],ans:0,explain:'AX\u2082E\u2082: BP=2 LP=2 SN=4 \u2192 Electron Geom=Tetrahedral \u0e41\u0e15\u0e48 Molecular Geom=Bent (~104.5\u00b0)',hints:['\u0e19\u0e31\u0e1a X=2 E=2','SN = 2+2 = 4','SN=4 \u2192 Electron Geometry = Tetrahedral','\u0e21\u0e35 LP 2 \u0e04\u0e39\u0e48 \u0e15\u0e31\u0e14\u0e2d\u0e2d\u0e01 \u2192 \u0e40\u0e2b\u0e25\u0e37\u0e2d 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21','\u0e2d\u0e30\u0e15\u0e2d\u0e21 2 \u0e07\u0e2d \u2192 Bent']},
  {q:'AX\u2085 มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(5,0),opts:['Trigonal Bipyramidal','Octahedral','Tetrahedral','T-shaped'],ans:0,explain:'AX\u2085: BP=5 LP=0 SN=5 \u2192 Trigonal Bipyramidal \u0e21\u0e38\u0e21 90\u00b0 120\u00b0 180\u00b0',hints:['\u0e19\u0e31\u0e1a X=5 E=0','SN = 5','SN=5 \u0e44\u0e21\u0e48\u0e21\u0e35 LP \u2192 Electron Geom = Trigonal Bipyramidal','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u2192 Molecular Geom = Trigonal Bipyramidal','\u0e21\u0e35 3 Equatorial + 2 Axial']},
  {q:'AX\u2084E มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(4,1),opts:['Seesaw','\u0e44\u0e21\u0e49\u0e01\u0e23\u0e30\u0e14\u0e32\u0e19\u0e2b\u0e01','Square Planar','Tetrahedral'],ans:0,explain:'AX\u2084E: BP=4 LP=1 SN=5 \u2192 Seesaw (\u0e44\u0e21\u0e49\u0e01\u0e23\u0e30\u0e14\u0e32\u0e19\u0e2b\u0e01) LP \u0e2d\u0e22\u0e39\u0e48 Equatorial',hints:['\u0e19\u0e31\u0e1a X=4 E=1','SN = 4+1 = 5','SN=5 \u2192 Electron Geom = Trigonal Bipyramidal','LP \u0e2d\u0e22\u0e39\u0e48 Equatorial \u0e25\u0e14\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01\u0e44\u0e14\u0e49\u0e14\u0e35\u0e01\u0e27\u0e48\u0e32','Molecular Geom = Seesaw']},
  {q:'AX\u2083E\u2082 มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(3,2),opts:['T-shaped','\u0e23\u0e39\u0e1b\u0e15\u0e31\u0e27 T','Trigonal Planar','Trigonal Pyramidal'],ans:0,explain:'AX\u2083E\u2082: BP=3 LP=2 SN=5 \u2192 T-shaped LP 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48 Equatorial',hints:['\u0e19\u0e31\u0e1a X=3 E=2','SN = 3+2 = 5','SN=5 \u2192 Electron Geom = Trigonal Bipyramidal','LP 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48 Equatorial \u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14','\u0e40\u0e2b\u0e25\u0e37\u0e2d F Axial 2 + F Equatorial 1 = T-shaped']},
  {q:'AX\u2082E\u2083 มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(2,3),opts:['Linear','\u0e40\u0e2a\u0e49\u0e19\u0e15\u0e23\u0e07','Bent','T-shaped'],ans:0,explain:'AX\u2082E\u2083: BP=2 LP=3 SN=5 \u2192 Linear LP 3 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48 Equatorial \u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2d\u0e22\u0e39\u0e48 Axial',hints:['\u0e19\u0e31\u0e1a X=2 E=3','SN = 2+3 = 5','SN=5 \u2192 Electron Geom = Trigonal Bipyramidal','LP 3 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48 Equatorial \u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14','\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e2b\u0e25\u0e37\u0e2d 2 \u0e2d\u0e22\u0e39\u0e48 Axial \u2192 Linear']},
  {q:'AX\u2086 มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(6,0),opts:['Octahedral','Trigonal Bipyramidal','Square Planar','Tetrahedral'],ans:0,explain:'AX\u2086: BP=6 LP=0 SN=6 \u2192 Octahedral \u0e21\u0e38\u0e21 90\u00b0 \u0e41\u0e25\u0e30 180\u00b0',hints:['\u0e19\u0e31\u0e1a X=6 E=0','SN = 6','SN=6 \u0e44\u0e21\u0e48\u0e21\u0e35 LP \u2192 Electron Geom = Octahedral','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u2192 Molecular Geom = Octahedral','6 \u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e2d\u0e22\u0e39\u0e48\u0e1a\u0e19\u0e41\u0e01\u0e19 \u00b1X \u00b1Y \u00b1Z']},
  {q:'AX\u2085E มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(5,1),opts:['Square Pyramidal','Octahedral','Trigonal Bipyramidal','Square Planar'],ans:0,explain:'AX\u2085E: BP=5 LP=1 SN=6 \u2192 Square Pyramidal (\u0e1e\u0e35\u0e23\u0e30\u0e21\u0e34\u0e14\u0e10\u0e32\u0e19\u0e2a\u0e35\u0e48\u0e40\u0e2b\u0e25\u0e35\u0e48\u0e22\u0e21)',hints:['\u0e19\u0e31\u0e1a X=5 E=1','SN = 5+1 = 6','SN=6 \u2192 Electron Geom = Octahedral','LP 1 \u0e04\u0e39\u0e48\u0e14\u0e31\u0e19\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e25\u0e07','\u0e40\u0e2b\u0e25\u0e37\u0e2d 5 \u0e2d\u0e30\u0e15\u0e2d\u0e21 = Square Pyramidal']},
  {q:'AX\u2084E\u2082 มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(4,2),opts:['Square Planar','Octahedral','Seesaw','Tetrahedral'],ans:0,explain:'AX\u2084E\u2082: BP=4 LP=2 SN=6 \u2192 Square Planar LP 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21\u0e01\u0e31\u0e19',hints:['\u0e19\u0e31\u0e1a X=4 E=2','SN = 4+2 = 6','SN=6 \u2192 Electron Geom = Octahedral','LP 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21\u0e01\u0e31\u0e19 (Trans) \u0e25\u0e14\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01\u0e2a\u0e39\u0e07\u0e2a\u0e38\u0e14','\u0e40\u0e2b\u0e25\u0e37\u0e2d 4 \u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e43\u0e19\u0e23\u0e30\u0e19\u0e32\u0e1a = Square Planar']},
  {q:'NH\u2083 มี AXE Formula แบบใด?',visual:makeMolSvg('NH\u2083'),opts:['AX\u2083E','AX\u2083','AX\u2082E','AX\u2084E'],ans:0,explain:'NH\u2083: N \u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 BP=3 LP=1 \u2192 AX\u2083E',hints:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d N','N \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a H 3 \u0e2d\u0e30\u0e15\u0e2d\u0e21 \u2192 BP=3','N \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48 \u2192 LP=1','AXE = AX\u2083E (A=N, X\u2083=BP3, E=LP1)','SN = 3+1 = 4']},
  {q:'H\u2082O มี AXE Formula แบบใด?',visual:makeMolSvg('H\u2082O'),opts:['AX\u2082E\u2082','AX\u2082E','AX\u2082','AX\u2083E'],ans:0,explain:'H\u2082O: O \u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 BP=2 LP=2 \u2192 AX\u2082E\u2082',hints:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d O','O \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a H 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21 \u2192 BP=2','O \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48 \u2192 LP=2','AXE = AX\u2082E\u2082','SN = 2+2 = 4']},
  {q:'CO\u2082 มี AXE Formula แบบใด?',visual:makeMolSvg('CO\u2082'),opts:['AX\u2082','AX\u2083','AX\u2082E','AX\u2084'],ans:0,explain:'CO\u2082: C \u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 \u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48\u0e01\u0e31\u0e1a O 2 \u0e02\u0e49\u0e32\u0e07 BP=2 LP=0 \u2192 AX\u2082',hints:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d C','C \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48\u0e01\u0e31\u0e1a O 2 \u0e02\u0e49\u0e32\u0e07 (\u0e19\u0e31\u0e1a\u0e40\u0e1b\u0e47\u0e19 2 \u0e01\u0e25\u0e38\u0e48\u0e21)','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e1a\u0e19 C \u2192 LP=0','AXE = AX\u2082','SN = 2']},
  {q:'CH\u2084 มี AXE Formula แบบใด?',visual:makeMolSvg('CH\u2084'),opts:['AX\u2084','AX\u2083E','AX\u2084E','AX\u2083'],ans:0,explain:'CH\u2084: C \u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 BP=4 LP=0 \u2192 AX\u2084',hints:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d C','C \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a H 4 \u0e2d\u0e30\u0e15\u0e2d\u0e21 \u2192 BP=4','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e1a\u0e19 C \u2192 LP=0','AXE = AX\u2084']},
  {q:'SO\u2082 มี AXE Formula แบบใด?',visual:makeMolSvg('SO\u2082'),opts:['AX\u2082E','AX\u2082','AX\u2082E\u2082','AX\u2083'],ans:0,explain:'SO\u2082: S \u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 BP=2 LP=1 \u2192 AX\u2082E',hints:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d S','S \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a O 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21 \u2192 BP=2','S \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48 \u2192 LP=1','SN = 2+1 = 3','AXE = AX\u2082E']},
  {q:'BF\u2083 มี AXE Formula แบบใด?',visual:makeMolSvg('BF\u2083'),opts:['AX\u2083','AX\u2082E','AX\u2083E','AX\u2084'],ans:0,explain:'BF\u2083: B \u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 BP=3 LP=0 \u2192 AX\u2083',hints:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d B','B \u0e21\u0e35\u0e40\u0e27\u0e40\u0e25\u0e19\u0e0b\u0e4c\u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19 3 \u0e15\u0e31\u0e27 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 3','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e1a\u0e19 B \u2192 LP=0','SN = 3','AXE = AX\u2083']},
  {q:'XeF\u2082 มี AXE Formula แบบใด?',visual:makeAXESvg(2,3),opts:['AX\u2082E\u2083','AX\u2082E','AX\u2082E\u2082','AX\u2083E\u2082'],ans:0,explain:'XeF\u2082: Xe \u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 BP=2 LP=3 \u2192 AX\u2082E\u2083',hints:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d Xe','Xe \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 2 \u0e2d\u0e30\u0e15\u0e2d\u0e21 \u2192 BP=2','Xe \u0e40\u0e1b\u0e47\u0e19\u0e41\u0e01\u0e4a\u0e2a\u0e21\u0e35\u0e15\u0e23\u0e30\u0e01\u0e39\u0e25 \u0e21\u0e35 LP=3','SN = 2+3 = 5','AXE = AX\u2082E\u2083']},
  {q:'XeF\u2084 มี AXE Formula แบบใด?',visual:makeAXESvg(4,2),opts:['AX\u2084E\u2082','AX\u2084E','AX\u2084','AX\u2083E\u2082'],ans:0,explain:'XeF\u2084: Xe \u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 BP=4 LP=2 \u2192 AX\u2084E\u2082',hints:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d Xe','Xe \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 4 \u0e2d\u0e30\u0e15\u0e2d\u0e21 \u2192 BP=4','Xe \u0e21\u0e35 LP=2','SN = 4+2 = 6','AXE = AX\u2084E\u2082']},
  {q:'H\u2082O มีมุมพันธะประมาณเท่าใด?',visual:makeMolSvg('H\u2082O'),opts:['104.5\u00b0','109.5\u00b0','120\u00b0','107\u00b0'],ans:0,explain:'H\u2082O (AX\u2082E\u2082): LP 2 \u0e04\u0e39\u0e48\u0e1c\u0e25\u0e31\u0e01\u0e41\u0e23\u0e07 \u0e21\u0e38\u0e21\u0e25\u0e14\u0e40\u0e2b\u0e25\u0e37\u0e2d ~104.5\u00b0',hints:['H\u2082O \u0e40\u0e1b\u0e47\u0e19 AX\u2082E\u2082 SN=4','Electron Geom = Tetrahedral \u0e21\u0e38\u0e21\u0e2d\u0e38\u0e14\u0e21\u0e04\u0e15\u0e34 109.5\u00b0','LP 2 \u0e04\u0e39\u0e48\u0e1c\u0e25\u0e31\u0e01\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e41\u0e23\u0e07\u0e21\u0e32\u0e01','\u0e21\u0e38\u0e21\u0e25\u0e14\u0e25\u0e07\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 NH\u2083','H\u2082O \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30 = ~104.5\u00b0']},
  {q:'NH\u2083 มีมุมพันธะประมาณเท่าใด?',visual:makeMolSvg('NH\u2083'),opts:['107\u00b0','109.5\u00b0','104.5\u00b0','120\u00b0'],ans:0,explain:'NH\u2083 (AX\u2083E): LP 1 \u0e04\u0e39\u0e48\u0e1c\u0e25\u0e31\u0e01 \u0e21\u0e38\u0e21\u0e25\u0e14\u0e08\u0e32\u0e01 109.5\u00b0 \u0e40\u0e2b\u0e25\u0e37\u0e2d ~107\u00b0',hints:['NH\u2083 \u0e40\u0e1b\u0e47\u0e19 AX\u2083E SN=4','Electron Geom = Tetrahedral \u0e21\u0e38\u0e21\u0e2d\u0e38\u0e14\u0e21\u0e04\u0e15\u0e34 109.5\u00b0','LP 1 \u0e04\u0e39\u0e48\u0e1c\u0e25\u0e31\u0e01\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e25\u0e47\u0e01\u0e19\u0e49\u0e2d\u0e22','\u0e21\u0e38\u0e21\u0e25\u0e14\u0e25\u0e07\u0e19\u0e49\u0e2d\u0e22\u0e01\u0e27\u0e48\u0e32 H\u2082O','NH\u2083 \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30 = ~107\u00b0']},
  {q:'SO\u2082 เป็น Bent แต่ Electron Geometry แบบใด?',visual:makeMolSvg('SO\u2082'),opts:['Trigonal Planar','Tetrahedral','Linear','Trigonal Bipyramidal'],ans:0,explain:'SO\u2082 (AX\u2082E) SN=3: Electron Geom = Trigonal Planar \u0e41\u0e15\u0e48 Molecular Geom = Bent',hints:['SO\u2082 \u0e21\u0e35 BP=2 LP=1','SN = 2+1 = 3','Electron Geometry \u0e19\u0e31\u0e1a\u0e17\u0e38\u0e01\u0e01\u0e25\u0e38\u0e48\u0e21 (BP+LP)','SN=3 \u2192 Electron Geometry = Trigonal Planar','Molecular Geometry (\u0e19\u0e31\u0e1a\u0e40\u0e09\u0e1e\u0e32\u0e30\u0e2d\u0e30\u0e15\u0e2d\u0e21) = Bent']},
  {q:'XeF\u2082 เป็น Linear แต่ Electron Geometry คืออะไร?',visual:makeAXESvg(2,3),opts:['Trigonal Bipyramidal','Octahedral','Linear','Tetrahedral'],ans:0,explain:'XeF\u2082 (AX\u2082E\u2083) SN=5: Electron Geom = Trigonal Bipyramidal \u0e41\u0e15\u0e48 Molecular Geom = Linear',hints:['XeF\u2082 \u0e21\u0e35 BP=2 LP=3','SN = 2+3 = 5','Electron Geometry \u0e19\u0e31\u0e1a\u0e17\u0e38\u0e01\u0e01\u0e25\u0e38\u0e48\u0e21','SN=5 \u2192 Electron Geometry = Trigonal Bipyramidal','Molecular Geometry (\u0e19\u0e31\u0e1a\u0e40\u0e09\u0e1e\u0e32\u0e30\u0e2d\u0e30\u0e15\u0e2d\u0e21) = Linear']},
  {q:'NH\u2083 มี Electron Geometry แบบใด?',visual:makeMolSvg('NH\u2083'),opts:['Tetrahedral','Trigonal Planar','Trigonal Pyramidal','Linear'],ans:0,explain:'NH\u2083 (AX\u2083E) SN=4: Electron Geom = Tetrahedral (\u0e19\u0e31\u0e1a LP \u0e14\u0e49\u0e27\u0e22)',hints:['NH\u2083 \u0e21\u0e35 BP=3 LP=1','SN = 3+1 = 4','Electron Geometry \u0e19\u0e31\u0e1a\u0e17\u0e38\u0e01\u0e01\u0e25\u0e38\u0e48\u0e21 (BP+LP)','SN=4 \u2192 Electron Geometry = Tetrahedral','Molecular Geometry = Trigonal Pyramidal (\u0e19\u0e31\u0e1a\u0e40\u0e09\u0e1e\u0e32\u0e30\u0e2d\u0e30\u0e15\u0e2d\u0e21)']},
  {q:'H\u2082O มี Electron Geometry แบบใด?',visual:makeMolSvg('H\u2082O'),opts:['Tetrahedral','Bent','Trigonal Planar','Linear'],ans:0,explain:'H\u2082O (AX\u2082E\u2082) SN=4: Electron Geom = Tetrahedral (\u0e19\u0e31\u0e1a LP \u0e14\u0e49\u0e27\u0e22)',hints:['H\u2082O \u0e21\u0e35 BP=2 LP=2','SN = 2+2 = 4','Electron Geometry \u0e19\u0e31\u0e1a BP+LP','SN=4 \u2192 Electron Geometry = Tetrahedral','Molecular Geometry = Bent (\u0e19\u0e31\u0e1a\u0e40\u0e09\u0e1e\u0e32\u0e30\u0e2d\u0e30\u0e15\u0e2d\u0e21)']},
  {q:'CH\u2084 กับ NH\u2083 ต่างกันอย่างไร?',visual:makeAXESvg(4,0),opts:['NH\u2083 \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48 \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e41\u0e04\u0e1a\u0e01\u0e27\u0e48\u0e32','CH\u2084 \u0e21\u0e35\u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30 120\u00b0','NH\u2083 \u0e40\u0e1b\u0e47\u0e19 Tetrahedral','CH\u2084 \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48'],ans:0,explain:'CH\u2084=AX\u2084 \u0e44\u0e21\u0e48\u0e21\u0e35 LP \u0e21\u0e38\u0e21 109.5\u00b0 | NH\u2083=AX\u2083E \u0e21\u0e35 LP 1 \u0e04\u0e39\u0e48 \u0e21\u0e38\u0e21\u0e25\u0e14\u0e40\u0e2b\u0e25\u0e37\u0e2d 107\u00b0',hints:['CH\u2084: BP=4 LP=0 SN=4 \u0e21\u0e38\u0e21 109.5\u00b0','NH\u2083: BP=3 LP=1 SN=4 \u0e21\u0e38\u0e21 ~107\u00b0','\u0e17\u0e31\u0e49\u0e07\u0e04\u0e39\u0e48\u0e21\u0e35 SN=4 Electron Geom = Tetrahedral','\u0e15\u0e48\u0e32\u0e07\u0e01\u0e31\u0e19\u0e15\u0e23\u0e07\u0e08\u0e33\u0e19\u0e27\u0e19\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27','LP \u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 = \u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e41\u0e04\u0e1a\u0e25\u0e07\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32']},
  {q:'ทำไม H\u2082O มีมุมพันธะเล็กกว่า NH\u2083?',visual:makeAXESvg(2,2),opts:['H\u2082O \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48 \u0e1c\u0e25\u0e31\u0e01\u0e41\u0e23\u0e07\u0e01\u0e27\u0e48\u0e32','H\u2082O \u0e40\u0e1b\u0e47\u0e19\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e40\u0e25\u0e47\u0e01\u0e01\u0e27\u0e48\u0e32','H\u2082O \u0e21\u0e35\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27','NH\u2083 \u0e21\u0e35 SN \u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32'],ans:0,explain:'H\u2082O (LP=2) vs NH\u2083 (LP=1): LP \u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 = \u0e1c\u0e25\u0e31\u0e01\u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 = \u0e21\u0e38\u0e21\u0e41\u0e04\u0e1a\u0e25\u0e07\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32',hints:['\u0e40\u0e1b\u0e23\u0e35\u0e22\u0e1a\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01: LP-LP > LP-BP > BP-BP','H\u2082O \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 2 \u0e04\u0e39\u0e48','NH\u2083 \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48','LP \u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 = \u0e1c\u0e25\u0e31\u0e01\u0e41\u0e23\u0e07\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 = \u0e21\u0e38\u0e21\u0e41\u0e04\u0e1a\u0e25\u0e07\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32','H\u2082O \u0e21\u0e38\u0e21 104.5\u00b0 < NH\u2083 \u0e21\u0e38\u0e21 107\u00b0']},
  {q:'Lone Pair ส่งผลต่อมุมพันธะอย่างไร?',visual:makeAXESvg(3,1),opts:['\u0e17\u0e33\u0e43\u0e2b\u0e49\u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e25\u0e47\u0e01\u0e25\u0e07','\u0e17\u0e33\u0e43\u0e2b\u0e49\u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e43\u0e2b\u0e0d\u0e48\u0e02\u0e36\u0e49\u0e19','\u0e44\u0e21\u0e48\u0e21\u0e35\u0e1c\u0e25','\u0e17\u0e33\u0e43\u0e2b\u0e49\u0e42\u0e21\u0e40\u0e25\u0e01\u0e38\u0e25\u0e40\u0e1b\u0e47\u0e19\u0e40\u0e2a\u0e49\u0e19\u0e15\u0e23\u0e07'],ans:0,explain:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e21\u0e35\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 Bond Pair \u0e08\u0e36\u0e07\u0e1a\u0e35\u0e1a\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e43\u0e2b\u0e49\u0e21\u0e38\u0e21\u0e41\u0e04\u0e1a\u0e25\u0e07',hints:['\u0e25\u0e33\u0e14\u0e31\u0e1a\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01: LP-LP > LP-BP > BP-BP','LP \u0e21\u0e35\u0e1e\u0e37\u0e49\u0e19\u0e17\u0e35\u0e48\u0e01\u0e27\u0e49\u0e32\u0e07\u0e01\u0e27\u0e48\u0e32 BP','LP \u0e1c\u0e25\u0e31\u0e01\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2d\u0e2d\u0e01\u0e08\u0e32\u0e01\u0e15\u0e33\u0e41\u0e2b\u0e19\u0e48\u0e07\u0e2d\u0e38\u0e14\u0e21\u0e04\u0e15\u0e34','\u0e1c\u0e25\u0e04\u0e37\u0e2d\u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e25\u0e14\u0e25\u0e07','\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07 CH\u2084\u2192NH\u2083\u2192H\u2082O \u0e21\u0e38\u0e21\u0e25\u0e14\u0e25\u0e07\u0e40\u0e23\u0e37\u0e48\u0e2d\u0e22\u0e46']},
  {q:'ลำดับแรงผลักอิเล็กตรอนที่ถูกต้อง?',visual:makeAXESvg(3,1),opts:['LP-LP > LP-BP > BP-BP','BP-BP > LP-LP > LP-BP','LP-BP > BP-BP > LP-LP','BP-BP > LP-BP > LP-LP'],ans:0,explain:'\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27\u0e04\u0e23\u0e2d\u0e07\u0e1e\u0e37\u0e49\u0e19\u0e17\u0e35\u0e48\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 \u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01 LP-LP \u0e2a\u0e39\u0e07\u0e2a\u0e38\u0e14',hints:['LP = \u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 \u0e21\u0e35\u0e1e\u0e37\u0e49\u0e19\u0e17\u0e35\u0e48\u0e01\u0e27\u0e49\u0e32\u0e07\u0e01\u0e27\u0e48\u0e32 BP','LP-LP \u0e2d\u0e22\u0e39\u0e48\u0e43\u0e01\u0e25\u0e49\u0e01\u0e31\u0e19 \u0e1c\u0e25\u0e31\u0e01\u0e41\u0e23\u0e07\u0e2a\u0e38\u0e14','LP-BP \u0e01\u0e47\u0e1c\u0e25\u0e31\u0e01\u0e44\u0e14\u0e49\u0e41\u0e23\u0e07','BP-BP \u0e1c\u0e25\u0e31\u0e01\u0e19\u0e49\u0e2d\u0e22\u0e2a\u0e38\u0e14\u0e40\u0e1e\u0e23\u0e32\u0e30\u0e1e\u0e37\u0e49\u0e19\u0e17\u0e35\u0e48\u0e41\u0e04\u0e1a\u0e17\u0e31\u0e49\u0e07\u0e04\u0e39\u0e48','\u0e25\u0e33\u0e14\u0e31\u0e1a: LP-LP > LP-BP > BP-BP']},
  {q:'BrF\u2085 มีรูปร่างโมเลกุลแบบใด?',visual:makeAXESvg(5,1),opts:['Square Pyramidal','Octahedral','Trigonal Bipyramidal','Square Planar'],ans:0,explain:'BrF\u2085 (AX\u2085E): SN=6 Electron Geom=Octahedral LP=1 \u2192 Square Pyramidal',hints:['Br \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 5 \u2192 BP=5','Br \u0e21\u0e35 LP=1','SN = 5+1 = 6','SN=6 \u2192 Electron Geom = Octahedral','LP 1 \u0e04\u0e39\u0e48\u0e14\u0e31\u0e19\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e25\u0e07 \u2192 Square Pyramidal']},
  {q:'PCl\u2085 มี Electron Geometry แบบใด?',visual:makeAXESvg(5,0),opts:['Trigonal Bipyramidal','Octahedral','Tetrahedral','Trigonal Planar'],ans:0,explain:'PCl\u2085 (AX\u2085) SN=5: Electron Geom = Trigonal Bipyramidal',hints:['PCl\u2085: BP=5 LP=0','SN = 5+0 = 5','Electron Geometry \u0e19\u0e31\u0e1a\u0e17\u0e38\u0e01\u0e01\u0e25\u0e38\u0e48\u0e21','SN=5 \u2192 Electron Geom = Trigonal Bipyramidal','\u0e44\u0e21\u0e48\u0e21\u0e35 LP Molecular Geom = TBP \u0e14\u0e49\u0e27\u0e22']},
  {q:'ข้อใดอธิบาย Electron Geometry ถูกต้อง?',visual:makeAXESvg(3,1),opts:['\u0e19\u0e31\u0e1a\u0e17\u0e31\u0e49\u0e07 Bond Pair \u0e41\u0e25\u0e30 Lone Pair \u0e23\u0e2d\u0e1a\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07','\u0e19\u0e31\u0e1a\u0e40\u0e09\u0e1e\u0e32\u0e30 Bond Pair','\u0e19\u0e31\u0e1a\u0e40\u0e09\u0e1e\u0e32\u0e30 Lone Pair','\u0e19\u0e31\u0e1a\u0e08\u0e33\u0e19\u0e27\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14'],ans:0,explain:'Electron Geometry \u0e19\u0e31\u0e1a\u0e17\u0e38\u0e01\u0e01\u0e25\u0e38\u0e48\u0e21\u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19 (BP+LP) \u0e23\u0e2d\u0e1a\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07',hints:['Electron Geometry = \u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e02\u0e2d\u0e07\u0e01\u0e25\u0e38\u0e48\u0e21\u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19\u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14','\u0e19\u0e31\u0e1a Bond Pair + Lone Pair \u0e23\u0e27\u0e21\u0e01\u0e31\u0e19','\u0e40\u0e17\u0e48\u0e32\u0e01\u0e31\u0e1a Steric Number','\u0e15\u0e48\u0e32\u0e07\u0e08\u0e32\u0e01 Molecular Geometry \u0e17\u0e35\u0e48\u0e19\u0e31\u0e1a\u0e40\u0e09\u0e1e\u0e32\u0e30\u0e2d\u0e30\u0e15\u0e2d\u0e21']},
  {q:'โมเลกุลใดมี Electron Geometry ≠ Molecular Geometry?',visual:makeAXESvg(3,1),opts:['NH\u2083 (\u0e21\u0e35 LP=1)','CO\u2082 (\u0e44\u0e21\u0e48\u0e21\u0e35 LP)','BF\u2083 (\u0e44\u0e21\u0e48\u0e21\u0e35 LP)','CH\u2084 (\u0e44\u0e21\u0e48\u0e21\u0e35 LP)'],ans:0,explain:'NH\u2083 (AX\u2083E) \u0e21\u0e35 LP=1 Electron Geom=Tetrahedral \u0e41\u0e15\u0e48 Molecular Geom=Trigonal Pyramidal',hints:['\u0e16\u0e49\u0e32 LP=0 \u2192 Electron Geom = Molecular Geom','\u0e16\u0e49\u0e32 LP>0 \u2192 \u0e2a\u0e2d\u0e07\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e19\u0e35\u0e49\u0e15\u0e48\u0e32\u0e07\u0e01\u0e31\u0e19','NH\u2083 \u0e21\u0e35 LP=1','CO\u2082 BF\u2083 CH\u2084 \u0e44\u0e21\u0e48\u0e21\u0e35 LP','\u0e40\u0e09\u0e1e\u0e32\u0e30 NH\u2083 \u0e17\u0e35\u0e48\u0e15\u0e48\u0e32\u0e07\u0e01\u0e31\u0e19']},
  {q:'SF\u2084 มีรูปร่างเป็น Seesaw เพราะเหตุใด?',visual:makeAXESvg(4,1),opts:['S \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48\u0e17\u0e35\u0e48 Equatorial','S \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48','F \u0e21\u0e35\u0e02\u0e19\u0e32\u0e14\u0e43\u0e2b\u0e0d\u0e48\u0e40\u0e01\u0e34\u0e19\u0e44\u0e1b','S \u0e21\u0e35\u0e2d\u0e34\u0e40\u0e25\u0e47\u0e01\u0e15\u0e23\u0e2d\u0e19 6 \u0e15\u0e31\u0e27'],ans:0,explain:'SF\u2084=AX\u2084E: S \u0e21\u0e35 LP 1 \u0e04\u0e39\u0e48\u0e17\u0e35\u0e48 Equatorial \u0e1c\u0e34\u0e14\u0e23\u0e39\u0e1b\u0e17\u0e23\u0e07\u0e2a\u0e35\u0e48\u0e2b\u0e19\u0e49\u0e32 \u2192 Seesaw',hints:['SF\u2084: BP=4 LP=1 SN=5','SN=5 \u2192 Electron Geom = Trigonal Bipyramidal','LP \u0e2d\u0e22\u0e39\u0e48 Equatorial (\u0e25\u0e14\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01\u0e44\u0e14\u0e49\u0e14\u0e35\u0e01\u0e27\u0e48\u0e32 Axial)','\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e17\u0e35\u0e48\u0e40\u0e2b\u0e25\u0e37\u0e2d\u0e44\u0e21\u0e48\u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23','Molecular Geom = Seesaw \u0e44\u0e21\u0e48\u0e43\u0e0a\u0e48 Tetrahedral']},
  {q:'ใน Trigonal Bipyramidal คู่โดดเดี่ยวควรอยู่ตำแหน่งใด?',visual:makeAXESvg(4,1),opts:['Equatorial','Axial','\u0e15\u0e23\u0e07\u0e01\u0e25\u0e32\u0e07','\u0e2a\u0e25\u0e31\u0e1a\u0e01\u0e31\u0e19'],ans:0,explain:'LP \u0e2d\u0e22\u0e39\u0e48 Equatorial \u0e21\u0e35\u0e21\u0e38\u0e21 120\u00b0 \u0e01\u0e31\u0e1a\u0e1e\u0e31\u0e19\u0e18\u0e30 \u0e25\u0e14\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01\u0e44\u0e14\u0e49\u0e14\u0e35\u0e01\u0e27\u0e48\u0e32 Axial (90\u00b0)',hints:['\u0e43\u0e19 TBP \u0e21\u0e35\u0e15\u0e33\u0e41\u0e2b\u0e19\u0e48\u0e07 Equatorial (\u0e23\u0e30\u0e19\u0e32\u0e1a) \u0e41\u0e25\u0e30 Axial (\u0e1a\u0e19-\u0e25\u0e48\u0e32\u0e07)','LP \u0e04\u0e27\u0e23\u0e2d\u0e22\u0e39\u0e48\u0e17\u0e35\u0e48\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01\u0e19\u0e49\u0e2d\u0e22\u0e17\u0e35\u0e48\u0e2a\u0e38\u0e14','Equatorial: \u0e21\u0e38\u0e21\u0e01\u0e31\u0e1a\u0e1e\u0e31\u0e19\u0e18\u0e30 = 120\u00b0','Axial: \u0e21\u0e38\u0e21\u0e01\u0e31\u0e1a\u0e1e\u0e31\u0e19\u0e18\u0e30 = 90\u00b0','90\u00b0 \u0e17\u0e33\u0e43\u0e2b\u0e49\u0e1c\u0e25\u0e31\u0e01\u0e41\u0e23\u0e07\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 120\u00b0 \u2192 LP \u0e2d\u0e22\u0e39\u0e48 Equatorial \u0e14\u0e35\u0e01\u0e27\u0e48\u0e32']},
  {q:'ใน Octahedral ถ้ามี LP 2 คู่ ควรอยู่ตำแหน่งใด?',visual:makeAXESvg(4,2),opts:['\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21\u0e01\u0e31\u0e19 (Trans)','\u0e2d\u0e22\u0e39\u0e48\u0e15\u0e34\u0e14\u0e01\u0e31\u0e19 (Cis)','\u0e2d\u0e22\u0e39\u0e48 Equatorial','\u0e2a\u0e25\u0e31\u0e1a\u0e01\u0e31\u0e19'],ans:0,explain:'LP 2 \u0e04\u0e39\u0e48\u0e43\u0e19 Octahedral \u0e04\u0e27\u0e23\u0e2d\u0e22\u0e39\u0e48\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21 (Trans) \u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e25\u0e14\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01 LP-LP \u0e43\u0e2b\u0e49\u0e19\u0e49\u0e2d\u0e22\u0e17\u0e35\u0e48\u0e2a\u0e38\u0e14',hints:['\u0e43\u0e19 Octahedral \u0e21\u0e35 6 \u0e15\u0e33\u0e41\u0e2b\u0e19\u0e48\u0e07','LP 2 \u0e04\u0e39\u0e48\u0e15\u0e49\u0e2d\u0e07\u0e01\u0e32\u0e23\u0e2d\u0e22\u0e39\u0e48\u0e2b\u0e48\u0e32\u0e07\u0e01\u0e31\u0e19\u0e21\u0e32\u0e01\u0e17\u0e35\u0e48\u0e2a\u0e38\u0e14','\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21\u0e01\u0e31\u0e19 = \u0e2b\u0e48\u0e32\u0e07\u0e17\u0e35\u0e48\u0e2a\u0e38\u0e14 = \u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01\u0e19\u0e49\u0e2d\u0e22\u0e2a\u0e38\u0e14','\u0e1c\u0e25\u0e04\u0e37\u0e2d 4 \u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e2d\u0e22\u0e39\u0e48\u0e43\u0e19\u0e23\u0e30\u0e19\u0e32\u0e1a','Molecular Geom = Square Planar']},
  {q:'PCl\u2085 มีตำแหน่งอะตอม Cl แบบใด?',visual:makeAXESvg(5,0),opts:['3 Equatorial + 2 Axial','4 Equatorial + 1 Axial','5 Equatorial','5 Axial'],ans:0,explain:'PCl\u2085 (AX\u2085) Trigonal Bipyramidal: 3 Equatorial (120\u00b0) + 2 Axial (90\u00b0)',hints:['PCl\u2085 = AX\u2085 SN=5 \u2192 TBP','TBP \u0e41\u0e1a\u0e48\u0e07\u0e40\u0e1b\u0e47\u0e19 Equatorial \u0e41\u0e25\u0e30 Axial','Equatorial = 3 \u0e15\u0e33\u0e41\u0e2b\u0e19\u0e48\u0e07\u0e43\u0e19\u0e23\u0e30\u0e19\u0e32\u0e1a','Axial = 2 \u0e15\u0e33\u0e41\u0e2b\u0e19\u0e48\u0e07\u0e1a\u0e19-\u0e25\u0e48\u0e32\u0e07','Cl \u0e21\u0e35 3 Equatorial + 2 Axial']},
  {q:'AX\u2082E\u2082 มีมุมพันธะใกล้เคียงกี่องศา?',visual:makeAXESvg(2,2),opts:['104.5\u00b0','109.5\u00b0','107\u00b0','120\u00b0'],ans:0,explain:'AX\u2082E\u2082 SN=4 Tetrahedral LP=2 \u0e1c\u0e25\u0e31\u0e01\u0e41\u0e23\u0e07\u0e21\u0e32\u0e01 \u0e21\u0e38\u0e21 ~104.5\u00b0 \u0e40\u0e0a\u0e48\u0e19 H\u2082O',hints:['AX\u2082E\u2082 SN=4 \u2192 Electron Geom = Tetrahedral','\u0e21\u0e38\u0e21\u0e2d\u0e38\u0e14\u0e21\u0e04\u0e15\u0e34 = 109.5\u00b0','LP 2 \u0e04\u0e39\u0e48\u0e1c\u0e25\u0e31\u0e01\u0e23\u0e38\u0e19\u0e41\u0e23\u0e07','\u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e25\u0e14\u0e25\u0e07\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32 NH\u2083','AX\u2082E\u2082 \u0e21\u0e38\u0e21 ~104.5\u00b0']},
  {q:'XeF\u2084 เป็นรูปร่างแบบใด เพราะอะไร?',visual:makeAXESvg(4,2),opts:['Square Planar \u0e40\u0e1e\u0e23\u0e32\u0e30 LP 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21','Octahedral \u0e40\u0e1e\u0e23\u0e32\u0e30 SN=6','Square Pyramidal \u0e40\u0e1e\u0e23\u0e32\u0e30 LP=1','T-shaped \u0e40\u0e1e\u0e23\u0e32\u0e30 LP=2'],ans:0,explain:'XeF\u2084 (AX\u2084E\u2082): LP 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e15\u0e23\u0e07\u0e02\u0e49\u0e32\u0e21 \u2192 Square Planar',hints:['XeF\u2084: BP=4 LP=2 SN=6','SN=6 \u2192 Electron Geom = Octahedral','LP 2 \u0e04\u0e39\u0e48\u0e2d\u0e22\u0e39\u0e48 Trans \u0e25\u0e14\u0e41\u0e23\u0e07\u0e1c\u0e25\u0e31\u0e01\u0e43\u0e2b\u0e49\u0e19\u0e49\u0e2d\u0e22\u0e17\u0e35\u0e48\u0e2a\u0e38\u0e14','\u0e40\u0e2b\u0e25\u0e37\u0e2d 4 \u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e43\u0e19\u0e23\u0e30\u0e19\u0e32\u0e1a','Molecular Geom = Square Planar']},
  {q:'CO\u2082 มีรูปร่างโมเลกุลแบบใด?',visual:makeMolSvg('CO\u2082'),opts:['Linear (\u0e40\u0e2a\u0e49\u0e19\u0e15\u0e23\u0e07)','Bent (\u0e07\u0e2d)','Trigonal Planar','Tetrahedral'],ans:0,explain:'CO\u2082 (AX\u2082): C \u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 BP=2 LP=0 \u2192 Linear \u0e21\u0e38\u0e21 180\u00b0',hints:['\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07\u0e04\u0e37\u0e2d C','C \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48\u0e01\u0e31\u0e1a O 2 \u0e02\u0e49\u0e32\u0e07','\u0e44\u0e21\u0e48\u0e21\u0e35 LP \u0e1a\u0e19 C','SN = 2 \u2192 Linear','CO\u2082 = O=C=O \u0e21\u0e38\u0e21 180\u00b0 \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27']},
  {q:'NH\u2083 มีกี่คู่โดดเดี่ยว?',visual:makeMolSvg('NH\u2083'),opts:['1','0','2','3'],ans:0,explain:'NH\u2083 (AX\u2083E): N \u0e21\u0e35\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 1 \u0e04\u0e39\u0e48',hints:['\u0e2d\u0e48\u0e32\u0e19 AXE Formula: A=\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 X=BP E=LP','NH\u2083 = AX\u2083E','E = Lone Pair = 1','LP = 1 \u0e04\u0e39\u0e48']},
  {q:'SF\u2086 มีกี่คู่ร่วมพันธะ?',visual:makeAXESvg(6,0),opts:['6','4','5','8'],ans:0,explain:'SF\u2086 (AX\u2086): S \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 6 \u0e2d\u0e30\u0e15\u0e2d\u0e21 BP=6',hints:['SF\u2086: S \u0e40\u0e1b\u0e47\u0e19\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07','S \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e01\u0e31\u0e1a F 6 \u0e2d\u0e30\u0e15\u0e2d\u0e21','Bond Pair = \u0e08\u0e33\u0e19\u0e27\u0e19\u0e1e\u0e31\u0e19\u0e18\u0e30 = 6','LP = 0','AXE = AX\u2086']},
  {q:'AXE Formula อ่านอย่างไร?',visual:makeAXESvg(2,1),opts:['A=\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 X=Bond Pair E=Lone Pair','A=Bond Pair X=Lone Pair E=\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07','A=Lone Pair X=Bond Pair E=\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07','A=\u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07 X=Bond Pair E=Electron'],ans:0,explain:'AXE: A=\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07 X=\u0e04\u0e39\u0e48\u0e23\u0e48\u0e27\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30 E=\u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27',hints:['AXE \u0e40\u0e1b\u0e47\u0e19\u0e2a\u0e31\u0e0d\u0e25\u0e31\u0e01\u0e29\u0e13\u0e4c\u0e41\u0e17\u0e19\u0e2a\u0e48\u0e27\u0e19\u0e15\u0e48\u0e32\u0e07\u0e46','A = Central Atom = \u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07','X = Bond Pair = \u0e04\u0e39\u0e48\u0e23\u0e48\u0e27\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30','E = Lone Pair = \u0e04\u0e39\u0e48\u0e42\u0e14\u0e14\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27','Steric Number = X + E = BP + LP']}
];

/* ================================================ QUIZ ENGINE ================================================ */
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
let quizMode='normal',timerInterval=null,timeLeft=15,wrongList=[],hintStep=0;
let quizState={questions:[],current:0,lives:3,score:0,studentName:'',answered:false,finished:false,correct:0};
function setQuizMode(mode){quizMode=mode;document.querySelectorAll('.qmode-btn').forEach(b=>b.classList.remove('active'));document.getElementById(mode==='normal'?'qmNormal':'qmSpeed').classList.add('active');}
function startQuiz(){
  const name=document.getElementById('studentName').value.trim();if(!name){alert('กรุณากรอกชื่อผู้เรียนก่อน');return;}
  quizState={questions:shuffle(QUESTIONS),current:0,lives:3,score:0,studentName:name,answered:false,finished:false,correct:0};wrongList=[];
  document.getElementById('quizStart').classList.add('hidden');document.getElementById('quizOver').classList.add('hidden');document.getElementById('quizSummary').classList.add('hidden');document.getElementById('quizGame').classList.remove('hidden');
  document.getElementById('hudTimer').classList.toggle('hidden',quizMode!=='speed');renderQuestion();
}
function startTimer(){
  clearInterval(timerInterval);if(quizMode!=='speed')return;
  timeLeft=15;document.getElementById('timerNum').textContent=timeLeft;document.getElementById('hudTimer').classList.remove('urgent');
  timerInterval=setInterval(()=>{timeLeft--;document.getElementById('timerNum').textContent=timeLeft;
    if(timeLeft<=5)document.getElementById('hudTimer').classList.add('urgent');
    if(timeLeft<=0){clearInterval(timerInterval);if(!quizState.answered){quizState.answered=true;quizState.lives--;
      const q=quizState.questions[quizState.current];wrongList.push({q:q.q,correct:q.opts[q.ans],explain:q.explain});
      const fb=document.getElementById('quizFeedback');fb.className='quiz-feedback wrong-fb';fb.innerHTML='\u23f0 \u0e2b\u0e21\u0e14\u0e40\u0e27\u0e25\u0e32! \u0e04\u0e33\u0e15\u0e2d\u0e1a\u0e17\u0e35\u0e48\u0e16\u0e39\u0e01\u0e04\u0e37\u0e2d: <strong>'+q.opts[q.ans]+'</strong><br><small>'+q.explain+'</small>';fb.classList.remove('hidden');
      document.querySelectorAll('.option-btn').forEach((b,i)=>{b.disabled=true;if(i===q.ans)b.classList.add('correct');});
      document.getElementById('hudLives').textContent='\u2764\ufe0f'.repeat(quizState.lives)+'\uD83D\uDDA4'.repeat(3-quizState.lives);
      if(quizState.lives<=0)setTimeout(showGameOver,1200);else document.getElementById('btnNext').classList.remove('hidden');}}},1000);
}
function renderQuestion(){
  const qs=quizState.questions,i=quizState.current;if(i>=qs.length){showQuizComplete();return;}
  const q=qs[i];quizState.answered=false;hintStep=0;
  document.getElementById('hudLives').textContent='\u2764\ufe0f'.repeat(quizState.lives)+'\uD83D\uDDA4'.repeat(3-quizState.lives);
  document.getElementById('progressBar').style.width=(i/qs.length*100)+'%';
  document.getElementById('hudQ').textContent='\u0e02\u0e49\u0e2d '+(i+1)+'/'+qs.length;
  document.getElementById('hudScore').textContent=quizState.score;
  document.getElementById('levelBadge').textContent=i<17?'\u2b50 Beginner':i<34?'\u2b50\u2b50 Intermediate':'\u2b50\u2b50\u2b50 Advanced';
  document.getElementById('qNum').textContent='\u0e02\u0e49\u0e2d\u0e17\u0e35\u0e48 '+(i+1);
  document.getElementById('questionText').textContent=q.q;
  const vis=document.getElementById('quizVisual');if(vis&&q.visual)vis.innerHTML=q.visual;
  const og=document.getElementById('optionsGrid');og.innerHTML='';
  q.opts.forEach((opt,idx)=>{const btn=document.createElement('button');btn.className='option-btn';btn.textContent=opt;btn.onclick=()=>answerQuestion(idx);og.appendChild(btn);});
  document.getElementById('quizFeedback').classList.add('hidden');document.getElementById('btnNext').classList.add('hidden');
  document.getElementById('hintBox').innerHTML='';document.getElementById('hintBox').style.display='none';
  const hintCount=q.hints?Math.min(q.hints.length,5):0;
  document.getElementById('btnHint').textContent='\uD83D\uDCA1 \u0e04\u0e33\u0e41\u0e19\u0e30\u0e19\u0e33 ('+hintCount+' \u0e02\u0e31\u0e49\u0e19)';document.getElementById('btnHint').disabled=false;
  startTimer();
}
function answerQuestion(idx){
  if(quizState.answered)return;clearInterval(timerInterval);quizState.answered=true;
  const q=quizState.questions[quizState.current],correct=idx===q.ans;
  document.querySelectorAll('.option-btn').forEach((b,i)=>{b.disabled=true;if(i===q.ans)b.classList.add('correct');if(i===idx&&!correct)b.classList.add('wrong');});
  const fb=document.getElementById('quizFeedback');fb.classList.remove('hidden');
  if(correct){const bonus=quizMode==='speed'?Math.max(0,timeLeft):0;quizState.score+=10+bonus;quizState.correct++;
    fb.className='quiz-feedback correct-fb';fb.innerHTML='\u2705 \u0e16\u0e39\u0e01\u0e15\u0e49\u0e2d\u0e07! +'+(10+bonus)+' \u0e04\u0e30\u0e41\u0e19\u0e19'+(bonus>0?' (bonus +'+bonus+' \u0e27\u0e34)':'')+'\u2028<small>'+q.explain+'</small>';}
  else{quizState.lives--;wrongList.push({q:q.q,correct:q.opts[q.ans],explain:q.explain});
    fb.className='quiz-feedback wrong-fb';fb.innerHTML='\u274c \u0e44\u0e21\u0e48\u0e16\u0e39\u0e01 \u0e04\u0e33\u0e15\u0e2d\u0e1a\u0e17\u0e35\u0e48\u0e16\u0e39\u0e01\u0e04\u0e37\u0e2d: <strong>'+q.opts[q.ans]+'</strong><br><small>'+q.explain+'</small>';
    document.getElementById('hudLives').textContent='\u2764\ufe0f'.repeat(quizState.lives)+'\uD83D\uDDA4'.repeat(3-quizState.lives);}
  document.getElementById('hudScore').textContent=quizState.score;
  if(quizState.lives<=0)setTimeout(showGameOver,1200);else document.getElementById('btnNext').classList.remove('hidden');
}
function nextQuestion(){quizState.current++;if(quizState.current>=quizState.questions.length){showQuizComplete();return;}renderQuestion();}
function useHint(){
  if(quizState.answered)return;const q=quizState.questions[quizState.current];if(!q.hints||!q.hints.length)return;
  const hbox=document.getElementById('hintBox');hbox.style.display='block';
  hintStep=Math.min(hintStep+1,q.hints.length);
  hbox.innerHTML='<div class="hint-title">\uD83D\uDCA1 \u0e04\u0e33\u0e41\u0e19\u0e30\u0e19\u0e33 ('+hintStep+'/'+q.hints.length+' \u0e02\u0e31\u0e49\u0e19)</div>'+
    q.hints.slice(0,hintStep).map((h,i)=>`<div class="hint-step"><span class="hint-num">${i+1}</span>${h}</div>`).join('');
  if(hintStep>=q.hints.length){document.getElementById('btnHint').disabled=true;document.getElementById('btnHint').textContent='\uD83D\uDCA1 \u0e04\u0e33\u0e41\u0e19\u0e30\u0e19\u0e33\u0e04\u0e23\u0e1a\u0e41\u0e25\u0e49\u0e27';}
}
function showGameOver(){clearInterval(timerInterval);document.getElementById('quizGame').classList.add('hidden');document.getElementById('quizOver').classList.remove('hidden');document.getElementById('quizOverMsg').textContent='\u0e15\u0e2d\u0e1a\u0e16\u0e39\u0e01 '+quizState.correct+' \u0e02\u0e49\u0e2d \u0e08\u0e32\u0e01 '+(quizState.current+1)+' \u0e02\u0e49\u0e2d | \u0e04\u0e30\u0e41\u0e19\u0e19: '+quizState.score;}
function showQuizComplete(){
  clearInterval(timerInterval);quizState.finished=true;
  window._quizResult={name:quizState.studentName,score:quizState.score,correct:quizState.correct,total:quizState.questions.length,date:new Date().toLocaleDateString('th-TH',{year:'numeric',month:'long',day:'numeric'})};
  document.getElementById('quizGame').classList.add('hidden');document.getElementById('quizSummary').classList.remove('hidden');renderSummary();
}
function renderSummary(){
  const r=window._quizResult,pct=Math.round(r.correct/r.total*100);
  document.getElementById('summaryNameLine').textContent=r.name+' | '+r.date;
  document.getElementById('summaryStats').innerHTML=`<div class="summary-stat"><div class="summary-stat-num">${r.score}</div><div class="summary-stat-lbl">\u0e04\u0e30\u0e41\u0e19\u0e19\u0e23\u0e27\u0e21</div></div><div class="summary-stat"><div class="summary-stat-num">${r.correct}/${r.total}</div><div class="summary-stat-lbl">\u0e15\u0e2d\u0e1a\u0e16\u0e39\u0e01</div></div><div class="summary-stat"><div class="summary-stat-num">${pct}%</div><div class="summary-stat-lbl">\u0e04\u0e27\u0e32\u0e21\u0e41\u0e21\u0e48\u0e19\u0e22\u0e33</div></div><div class="summary-stat"><div class="summary-stat-num">${wrongList.length}</div><div class="summary-stat-lbl">\u0e02\u0e49\u0e2d\u0e17\u0e35\u0e48\u0e1c\u0e34\u0e14</div></div>`;
  const wl=document.getElementById('summaryWrongList');
  wl.innerHTML=wrongList.length===0?'<p style="color:var(--accent);font-weight:600;text-align:center;padding:16px">\uD83C\uDF89 \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e49\u0e2d\u0e17\u0e35\u0e48\u0e1c\u0e34\u0e14\u0e40\u0e25\u0e22!</p>':'<h4>\uD83D\uDCCB \u0e02\u0e49\u0e2d\u0e17\u0e35\u0e48\u0e15\u0e2d\u0e1a\u0e1c\u0e34\u0e14 ('+wrongList.length+' \u0e02\u0e49\u0e2d)</h4>'+wrongList.map((w,i)=>`<div class="wrong-item"><div class="wrong-item-q">${i+1}. ${w.q}</div><div class="wrong-item-ans">✓ ${w.correct}</div></div>`).join('');
}
function goToCert(){showPage('certificate');}
function resetQuiz(){clearInterval(timerInterval);document.getElementById('quizOver').classList.add('hidden');document.getElementById('quizSummary').classList.add('hidden');document.getElementById('quizStart').classList.remove('hidden');document.getElementById('quizGame').classList.add('hidden');}
function retakeQuiz(){showPage('quiz');resetQuiz();}

/* ================================================ MOLECULE EXPLORER ================================================ */
const MOLECULE_DB=[
  {id:'H2O_mol',formula:'H\u2082O',nameThai:'\u0e19\u0e49\u0e33',category:'triatomic',icon:'\uD83C\uDF0A',vseprKey:'AX2E2',polar:true,
    atoms:[{sym:'O',pos:[0,0,0],r:0.42},{sym:'H',pos:[0.96,-0.93,0],r:0.28},{sym:'H',pos:[-0.96,-0.93,0],r:0.28}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1}],lpPositions:[[0,1.2,0]],
    shape:'Bent (~104.5\u00b0)',props:{mw:'18.02',bp:'100\u00b0C',dipole:'1.85 D'},teaching:'H\u2082O \u0e21\u0e35\u0e02\u0e31\u0e49\u0e27\u0e2a\u0e39\u0e07\u0e21\u0e32\u0e01 O \u0e21\u0e35 EN \u0e2a\u0e39\u0e07\u0e41\u0e25\u0e30 LP 2 \u0e04\u0e39\u0e48\u0e14\u0e31\u0e19\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e25\u0e07'},
  {id:'CO2_mol',formula:'CO\u2082',nameThai:'\u0e04\u0e32\u0e23\u0e4c\u0e1a\u0e2d\u0e19\u0e44\u0e14\u0e2d\u0e2d\u0e01\u0e44\u0e0b\u0e14\u0e4c',category:'triatomic',icon:'\uD83D\uDCA8',vseprKey:'AX2',polar:false,
    atoms:[{sym:'O',pos:[-1.6,0,0],r:0.40},{sym:'C',pos:[0,0,0],r:0.36},{sym:'O',pos:[1.6,0,0],r:0.40}],bonds:[{a:0,b:1,order:2},{a:1,b:2,order:2}],
    shape:'Linear (180\u00b0)',props:{mw:'44.01',bp:'-78.5\u00b0C',dipole:'0 D'},teaching:'CO\u2082 \u0e40\u0e2a\u0e49\u0e19\u0e15\u0e23\u0e07 Dipole 2 \u0e17\u0e34\u0e28\u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07 \u2192 \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 \u0e21\u0e35\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48 2 \u0e1e\u0e31\u0e19\u0e18\u0e30'},
  {id:'NH3_mol',formula:'NH\u2083',nameThai:'\u0e41\u0e2d\u0e21\u0e42\u0e21\u0e40\u0e19\u0e35\u0e22',category:'inorganic',icon:'\uD83E\uDDEA',vseprKey:'AX3E',polar:true,
    atoms:[{sym:'N',pos:[0,0.4,0],r:0.40},{sym:'H',pos:[1.03,-0.4,0.6],r:0.28},{sym:'H',pos:[-1.03,-0.4,0.6],r:0.28},{sym:'H',pos:[0,-0.4,-1.2],r:0.28}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1}],lpPositions:[[0,1.6,0]],
    shape:'Trigonal Pyramidal (~107\u00b0)',props:{mw:'17.03',bp:'-33.3\u00b0C',dipole:'1.47 D'},teaching:'NH\u2083 \u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 N \u0e21\u0e35 EN=3.04 \u0e41\u0e25\u0e30\u0e21\u0e35 LP 1 \u0e04\u0e39\u0e48'},
  {id:'CH4_mol',formula:'CH\u2084',nameThai:'\u0e21\u0e35\u0e40\u0e17\u0e19',category:'organic',icon:'\uD83D\uDD25',vseprKey:'AX4',polar:false,
    atoms:[{sym:'C',pos:[0,0,0],r:0.38},{sym:'H',pos:[1.03,1.03,1.03],r:0.28},{sym:'H',pos:[1.03,-1.03,-1.03],r:0.28},{sym:'H',pos:[-1.03,1.03,-1.03],r:0.28},{sym:'H',pos:[-1.03,-1.03,1.03],r:0.28}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1}],
    shape:'Tetrahedral (109.5\u00b0)',props:{mw:'16.04',bp:'-161.5\u00b0C',dipole:'0 D'},teaching:'CH\u2084 \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 Dipole 4 \u0e17\u0e34\u0e28\u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07'},
  {id:'BF3_mol',formula:'BF\u2083',nameThai:'\u0e42\u0e1a\u0e23\u0e2d\u0e19\u0e44\u0e15\u0e23\u0e1f\u0e25\u0e39\u0e2d\u0e44\u0e23\u0e14\u0e4c',category:'inorganic',icon:'\u2697\ufe0f',vseprKey:'AX3',polar:false,
    atoms:[{sym:'B',pos:[0,0,0],r:0.36},{sym:'F',pos:[1.5,0,0],r:0.38},{sym:'F',pos:[-0.75,1.3,0],r:0.38},{sym:'F',pos:[-0.75,-1.3,0],r:0.38}],bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1}],
    shape:'Trigonal Planar (120\u00b0)',props:{mw:'67.81',bp:'-99.9\u00b0C',dipole:'0 D'},teaching:'BF\u2083 \u0e2a\u0e21\u0e21\u0e32\u0e15\u0e23 Dipole 3 \u0e17\u0e34\u0e28 120\u00b0 \u0e2b\u0e31\u0e01\u0e25\u0e49\u0e32\u0e07 \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27'},
  {id:'SO2_mol',formula:'SO\u2082',nameThai:'\u0e0b\u0e31\u0e25\u0e40\u0e1f\u0e2d\u0e23\u0e4c\u0e44\u0e14\u0e2d\u0e2d\u0e01\u0e44\u0e0b\u0e14\u0e4c',category:'inorganic',icon:'\u2601\ufe0f',vseprKey:'AX2E',polar:true,
    atoms:[{sym:'S',pos:[0,0,0],r:0.44},{sym:'O',pos:[1.4,0.6,0],r:0.38},{sym:'O',pos:[-1.4,0.6,0],r:0.38}],bonds:[{a:0,b:1,order:2},{a:0,b:2,order:2}],lpPositions:[[0,-1.4,0]],
    shape:'Bent (~118\u00b0)',props:{mw:'64.07',bp:'-10\u00b0C',dipole:'1.63 D'},teaching:'SO\u2082 \u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 \u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07\u0e07\u0e2d (AX\u2082E) LP 1 \u0e04\u0e39\u0e48'}
];
let molInited=false,currentMolDB=null;
let mdRenderer,mdScene,mdCam,mdControls,mdGroup,mdSpin=false;
let mdShow={bond:true,lp:false,dipole:false};
function initMolecules(){
  if(!molInited){molInited=true;
    document.querySelectorAll('.mol-cat-btn').forEach(btn=>{btn.addEventListener('click',()=>{document.querySelectorAll('.mol-cat-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderMolGrid(btn.dataset.cat);});});
    renderMolGrid('all');}
}
function renderMolGrid(cat){
  const grid=document.getElementById('molGrid'),list=cat==='all'?MOLECULE_DB:MOLECULE_DB.filter(m=>m.category===cat);
  grid.innerHTML=list.map(mol=>{const chip=mol.polar?'<span class="mol-card-polarity polar">\u26a1 Polar</span>':'<span class="mol-card-polarity nonpolar">\u26aa Nonpolar</span>';
    return`<div class="mol-card" onclick="openMolDetail('${mol.id}')"><div class="mol-card-icon">${mol.icon}</div><div class="mol-card-formula">${mol.formula}</div><div class="mol-card-name">${mol.nameThai}</div><div class="mol-card-shape">${mol.shape.split(' ')[0]}</div><br>${chip}</div>`;}).join('');
}
function openMolDetail(id){
  currentMolDB=MOLECULE_DB.find(m=>m.id===id);if(!currentMolDB)return;
  document.getElementById('molGrid').style.display='none';document.getElementById('molCatBar').style.display='none';
  const det=document.getElementById('molDetail');det.style.display='block';
  document.getElementById('mdFormula').textContent=currentMolDB.formula;document.getElementById('mdName').textContent=currentMolDB.formula;document.getElementById('mdNameThai').textContent=currentMolDB.nameThai;
  initMolCanvas3D();buildMolScene3D();renderMolInfoPanel();
}
function closeMolDetail(){document.getElementById('molDetail').style.display='none';document.getElementById('molGrid').style.display='grid';document.getElementById('molCatBar').style.display='flex';if(mdGroup&&mdScene){mdScene.remove(mdGroup);mdGroup=null;}}
function initMolCanvas3D(){
  const canvas=document.getElementById('molCanvas');if(!canvas)return;
  if(!mdRenderer){
    mdRenderer=createRenderer(canvas,0x060618);mdScene=createScene();mdCam=new THREE.PerspectiveCamera(45,1,0.1,200);mdCam.position.set(0,0,9);
    mdControls=new THREE.OrbitControls(mdCam,mdRenderer.domElement);mdControls.enableDamping=true;mdControls.dampingFactor=0.07;
    (function anim(){requestAnimationFrame(anim);if(mdControls)mdControls.update();if(mdSpin&&mdGroup)mdGroup.rotation.y+=0.009;if(mdRenderer&&mdScene&&mdCam)mdRenderer.render(mdScene,mdCam);})();
  }
  const pw=canvas.parentElement.clientWidth||600,ph=Math.min(canvas.parentElement.clientHeight||480,520);
  mdRenderer.setSize(pw,ph);mdCam.aspect=pw/ph;mdCam.updateProjectionMatrix();
  new ResizeObserver(()=>{const c=document.getElementById('molCanvas');if(!c||!mdRenderer)return;
    const w=c.parentElement.clientWidth||600,h=Math.min(c.parentElement.clientHeight||480,520);mdRenderer.setSize(w,h);mdCam.aspect=w/h;mdCam.updateProjectionMatrix();
  }).observe(canvas.parentElement);
}
function buildMolScene3D(){
  if(!mdScene||!currentMolDB)return;if(mdGroup)mdScene.remove(mdGroup);
  mdGroup=buildRealMolGroup(currentMolDB,mdShow.lp,mdShow.bond);mdScene.add(mdGroup);fitCamera(mdGroup,mdCam,mdControls);
  const strip=document.getElementById('mdPolarityStrip');
  strip.textContent=currentMolDB.polar?'\u26a1 POLAR MOLECULE \u2013 \u0e21\u0e35\u0e02\u0e31\u0e49\u0e27':'\u26aa NONPOLAR MOLECULE \u2013 \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27';
  strip.className='mol-polarity-strip '+(currentMolDB.polar?'polar':'nonpolar');
}
function renderMolInfoPanel(){
  if(!currentMolDB)return;const mol=currentMolDB;
  const vd=VSEPR_DATA[mol.vseprKey];
  const allSyms=[...new Set(mol.atoms.map(a=>a.sym))];
  const ag=document.getElementById('mdAtomsGrid');
  if(ag)ag.innerHTML=allSyms.map(sym=>{const css=getAtomCSS(sym),val=EN[sym]||2.5;return`<div class="atom-card" style="border-color:${css};background:${css}15"><div class="atom-card-sym" style="color:${css}">${sym}</div><div class="atom-card-en" style="background:${css}25;color:${css}">EN = ${val}</div></div>`;}).join('');
  const pBox=document.getElementById('mdPolarityBox');
  if(pBox)pBox.innerHTML=`<div class="polarity-verdict ${mol.polar?'polar-v':'nonpolar-v'}">${mol.polar?'\u26a1 \u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 (Polar)':'\u26aa \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 (Nonpolar)'}</div><div class="polarity-explain">${mol.teaching}</div>
    <div style="margin-top:8px;font-size:.8rem;color:var(--text-muted)">Bond Legend: 1\u0e40\u0e2a\u0e49\u0e19=\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 | 2\u0e40\u0e2a\u0e49\u0e19=\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48 | 3\u0e40\u0e2a\u0e49\u0e19=\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2a\u0e32\u0e21</div>`;
  if(vd){const pg=document.getElementById('mdPropsGrid');
    if(pg)pg.innerHTML=[['⚖️ MW',mol.props.mw+'g/mol'],['\uD83C\uDF21\ufe0f \u0e08\u0e38\u0e14\u0e40\u0e14\u0e37\u0e2d\u0e14',mol.props.bp],['\uD83E\uDDED Dipole',mol.props.dipole],['\uD83D\uDD37 \u0e23\u0e39\u0e1b\u0e23\u0e48\u0e32\u0e07',mol.shape]].map(([l,v])=>`<div class="prop-item"><div class="prop-label">${l}</div><div class="prop-val">${v}</div></div>`).join('');}
}
function mdToggle(key){mdShow[key]=!mdShow[key];const map={bond:'mdBtnBond',lp:'mdBtnLP',dipole:'mdBtnDipole'};const btn=document.getElementById(map[key]);if(btn)btn.classList.toggle('active',mdShow[key]);buildMolScene3D();}
function mdToggleSpin(){mdSpin=!mdSpin;document.getElementById('mdBtnSpin').classList.toggle('active',mdSpin);}
function mdFitScreen(){if(mdGroup)fitCamera(mdGroup,mdCam,mdControls);}

/* ================================================ REAL MOLECULE BUILDER ================================================ */
let rmRenderer,rmScene,rmCam,rmControls,rmGroup,rmInited=false,rmMode='preset';
function initRealMol(){
  if(!rmInited){rmInited=true;
    const sel=document.getElementById('rmMolSelect');
    REAL_MOL_ORDER.forEach(k=>{const d=REAL_MOLECULES[k],opt=document.createElement('option');opt.value=k;opt.textContent=d.formula+' \u2013 '+d.nameThai;sel.appendChild(opt);});
    sel.onchange=()=>loadRealMol(sel.value);
    // Build from Elements selectors
    ['rmCentralEl','rmSurroundEl'].forEach(id=>{const s=document.getElementById(id);['H','C','N','O','F','S','P','Cl','Br','Xe','B'].forEach(sym=>{const o=document.createElement('option');o.value=sym;o.textContent=sym;s.appendChild(o);});});
    const canvas=document.getElementById('rmCanvas');
    rmRenderer=createRenderer(canvas);rmScene=createScene();
    rmCam=new THREE.PerspectiveCamera(45,1,0.1,100);rmCam.position.set(0,0,9);
    rmRenderer.setSize(canvas.parentElement.clientWidth||400,canvas.parentElement.clientHeight||360);
    rmCam.aspect=(canvas.parentElement.clientWidth||400)/(canvas.parentElement.clientHeight||360);rmCam.updateProjectionMatrix();
    rmControls=new THREE.OrbitControls(rmCam,rmRenderer.domElement);rmControls.enableDamping=true;rmControls.dampingFactor=0.08;
    (function anim(){requestAnimationFrame(anim);if(rmControls)rmControls.update();if(rmGroup)rmGroup.rotation.y+=0.009;if(rmRenderer)rmRenderer.render(rmScene,rmCam);})();
    new ResizeObserver(()=>{const c=document.getElementById('rmCanvas');if(!c||!rmRenderer)return;rmRenderer.setSize(c.parentElement.clientWidth||400,c.parentElement.clientHeight||360);rmCam.aspect=(c.parentElement.clientWidth||400)/(c.parentElement.clientHeight||360);rmCam.updateProjectionMatrix();}).observe(canvas.parentElement);
    loadRealMol('CO2');
  }
}
function setRmMode(mode){
  rmMode=mode;document.getElementById('rmPresetPanel').style.display=mode==='preset'?'block':'none';document.getElementById('rmBuildPanel').style.display=mode==='build'?'block':'none';
  document.querySelectorAll('.rm-tab').forEach(b=>b.classList.remove('active'));document.getElementById('rmTab'+mode.charAt(0).toUpperCase()+mode.slice(1)).classList.add('active');
}
function loadRealMol(key){
  const mol=REAL_MOLECULES[key];if(!mol)return;
  document.getElementById('rmMolSelect').value=key;
  document.getElementById('rmFormula').textContent=mol.formula;document.getElementById('rmNameThai').textContent=mol.nameThai;
  document.getElementById('rmLewis').textContent=mol.lewisText;document.getElementById('rmCentral').textContent=mol.centralAtom;
  document.getElementById('rmBP').textContent=mol.bondPairs;document.getElementById('rmLP').textContent=mol.lonePairs;
  document.getElementById('rmSN').textContent=mol.bondPairs+mol.lonePairs;document.getElementById('rmAXE').textContent=mol.axe;
  document.getElementById('rmEG').textContent=mol.electronGeom;document.getElementById('rmMG').textContent=mol.molecularGeom;
  document.getElementById('rmAngle').textContent=mol.bondAngle;
  document.getElementById('rmBondTypes').textContent=[...new Set(mol.bondTypes)].map(t=>t==='single'?'\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27':t==='double'?'\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48':'\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2a\u0e32\u0e21').join(', ');
  document.getElementById('rmPolar').textContent=mol.polar?'\u26a1 \u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 (Polar)':'\u26aa \u0e44\u0e21\u0e48\u0e21\u0e35\u0e02\u0e31\u0e49\u0e27 (Nonpolar)';
  document.getElementById('rmSteps').innerHTML=mol.explanationSteps.map((s,i)=>`<div class="rm-step"><span class="rm-step-num">${i+1}</span><span>${s}</span></div>`).join('');
  document.getElementById('rmLewisSvg').innerHTML=drawLewis(key);
  if(rmGroup)rmScene.remove(rmGroup);rmGroup=buildRealMolGroup(mol,mol.lonePairs>0,true);rmScene.add(rmGroup);fitCamera(rmGroup,rmCam,rmControls);
}
function drawLewis(key){
  const mol=REAL_MOLECULES[key];if(!mol)return'';
  const cx=160,cy=70,sas=mol.surroundingAtoms,bts=mol.bondTypes,n=sas.length;
  const angleStep=n>0?360/n:0;
  let svg=`<svg width="320" height="140" viewBox="0 0 320 140" style="background:#0d0d2b;border-radius:10px">`;
  svg+=`<circle cx="${cx}" cy="${cy}" r="20" fill="${getAtomCSS(mol.centralAtom)}" opacity="0.85"/>`;
  svg+=`<text x="${cx}" y="${cy+5}" text-anchor="middle" fill="white" font-size="13" font-weight="bold">${mol.centralAtom}</text>`;
  sas.forEach((sa,i)=>{
    const ang=(angleStep*i-90)*Math.PI/180,dx=Math.cos(ang)*70,dy=Math.sin(ang)*70;
    const sx=cx+dx,sy=cy+dy;const bt=bts[i]||'single';
    const bondOrder=bt==='triple'?3:bt==='double'?2:1;
    const perpX=-Math.sin(ang),perpY=Math.cos(ang);
    const offsets=bondOrder===1?[0]:bondOrder===2?[-5,5]:[-8,0,8];
    offsets.forEach(off=>{svg+=`<line x1="${(cx+perpX*off+Math.cos(ang)*20).toFixed(1)}" y1="${(cy+perpY*off+Math.sin(ang)*20).toFixed(1)}" x2="${(sx+perpX*off-Math.cos(ang)*16).toFixed(1)}" y2="${(sy+perpY*off-Math.sin(ang)*16).toFixed(1)}" stroke="#7dd3fc" stroke-width="2"/>`;});
    svg+=`<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="16" fill="${getAtomCSS(sa)}" opacity="0.85"/>`;
    svg+=`<text x="${sx.toFixed(1)}" y="${(sy+5).toFixed(1)}" text-anchor="middle" fill="white" font-size="12" font-weight="bold">${sa}</text>`;
  });
  if(mol.lonePairs>0){for(let lp=0;lp<Math.min(mol.lonePairs,3);lp++){const laAng=((angleStep*n)-90+(lp-1)*15)*Math.PI/180;
    svg+=`<circle cx="${(cx+Math.cos(laAng)*52).toFixed(1)}" cy="${(cy+Math.sin(laAng)*52).toFixed(1)}" r="4" fill="#c4b5fd"/>`;
    svg+=`<circle cx="${(cx+Math.cos(laAng)*60).toFixed(1)}" cy="${(cy+Math.sin(laAng)*60).toFixed(1)}" r="4" fill="#c4b5fd"/>`;}}
  svg+=`<text x="5" y="115" fill="rgba(200,210,255,.55)" font-size="9">Lewis: ${mol.lewisText}</text>`;
  svg+=`<text x="5" y="128" fill="rgba(200,210,255,.4)" font-size="8">1\u0e40\u0e2a\u0e49\u0e19=\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27 | 2\u0e40\u0e2a\u0e49\u0e19=\u0e04\u0e39\u0e48 | 3\u0e40\u0e2a\u0e49\u0e19=\u0e2a\u0e32\u0e21</text>`;
  svg+=`</svg>`;return svg;
}
function buildFromElements(){
  const centralEl=document.getElementById('rmCentralEl').value,surroundEl=document.getElementById('rmSurroundEl').value;
  const bpV=parseInt(document.getElementById('rmBuildBP').value),lpV=parseInt(document.getElementById('rmBuildLP').value);
  const bondTypeV=document.getElementById('rmBuildBondType').value,sn=bpV+lpV;
  const res=document.getElementById('rmBuildResult');
  if(sn>6){res.innerHTML='<div class="build-warn">\u26a0\ufe0f Steric Number '+sn+' \u0e40\u0e01\u0e34\u0e19\u0e02\u0e2d\u0e1a\u0e40\u0e02\u0e15 VSEPR \u0e21.4 (SN \u2264 6)</div>';return;}
  const match=SHAPE_ORDER.find(k=>VSEPR_DATA[k].bp===bpV&&VSEPR_DATA[k].lp===lpV);
  if(!match){res.innerHTML='<div class="build-warn">\u26a0\ufe0f \u0e44\u0e21\u0e48\u0e1e\u0e1a\u0e23\u0e39\u0e1b\u0e41\u0e1a\u0e1a\u0e19\u0e35\u0e49\u0e43\u0e19 VSEPR</div>';return;}
  const vd=VSEPR_DATA[match];
  res.innerHTML=`<div class="build-warn" style="background:#fef3c7;border-color:#f59e0b;color:#78350f">\u26a0\ufe0f \u0e42\u0e2b\u0e21\u0e14\u0e19\u0e35\u0e49\u0e40\u0e1b\u0e47\u0e19\u0e01\u0e32\u0e23\u0e08\u0e33\u0e25\u0e2d\u0e07\u0e1e\u0e37\u0e49\u0e19\u0e10\u0e32\u0e19\u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e1d\u0e36\u0e01 VSEPR \u0e04\u0e27\u0e23\u0e15\u0e23\u0e27\u0e08\u0e2a\u0e2d\u0e1a\u0e42\u0e04\u0e23\u0e07\u0e2a\u0e23\u0e49\u0e32\u0e07 Lewis \u0e40\u0e1e\u0e34\u0e48\u0e21\u0e40\u0e15\u0e34\u0e21</div><div style="margin-top:10px">
    ${row('\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e01\u0e25\u0e32\u0e07',centralEl)}${row('\u0e2d\u0e30\u0e15\u0e2d\u0e21\u0e23\u0e2d\u0e1a',surroundEl+'\u00d7'+bpV)}
    ${row('AXE Formula','<span class="info-tag">'+vd.axe+'</span>')}${row('SN','<strong>'+sn+'</strong>')}
    ${row('Electron Geometry','<span class="info-tag">'+vd.electronGeom+'</span>')}
    ${row('Molecular Geometry','<span class="info-tag" style="background:#f0fdf4;color:#065f46">'+vd.molecularGeom+' ('+vd.nameThai+')</span>')}
    ${row('\u0e21\u0e38\u0e21\u0e1e\u0e31\u0e19\u0e18\u0e30','<strong>'+vd.bondAngle+'</strong>')}
    ${row('\u0e0a\u0e19\u0e34\u0e14\u0e1e\u0e31\u0e19\u0e18\u0e30',bondTypeV==='single'?'\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e40\u0e14\u0e35\u0e48\u0e22\u0e27':bondTypeV==='double'?'\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e04\u0e39\u0e48':'\u0e1e\u0e31\u0e19\u0e18\u0e30\u0e2a\u0e32\u0e21')}</div>`;
  const bondOrder=bondTypeV==='triple'?3:bondTypeV==='double'?2:1;
  const custAtoms=[{sym:centralEl,pos:[0,0,0],r:0.42}];const custBonds=[];
  vd.positions.forEach((pos,i)=>{custAtoms.push({sym:surroundEl,pos,r:0.32});custBonds.push({a:0,b:i+1,order:bondOrder});});
  const custMol={atoms:custAtoms,bonds:custBonds,lpPositions:vd.lpPositions||[]};
  if(rmGroup)rmScene.remove(rmGroup);rmGroup=buildRealMolGroup(custMol,true,true);rmScene.add(rmGroup);fitCamera(rmGroup,rmCam,rmControls);
}

/* ================================================ CERTIFICATE ================================================ */
function initCertificate(){
  const r=window._quizResult;
  if(!r){document.getElementById('certNoData').classList.remove('hidden');document.getElementById('certWrap').classList.add('hidden');return;}
  document.getElementById('certNoData').classList.add('hidden');document.getElementById('certWrap').classList.remove('hidden');
  const pct=Math.round(r.correct/r.total*100);
  let badge,badgeIcon;if(pct>=90){badge='VSEPR Master';badgeIcon='\uD83C\uDFC6';}else if(pct>=70){badge='Molecular Explorer';badgeIcon='\uD83E\uDD47';}else if(pct>=50){badge='Chemistry Learner';badgeIcon='\uD83E\uDD48';}else{badge='Keep Practicing';badgeIcon='\uD83E\uDD49';}
  document.getElementById('certName').textContent=r.name;document.getElementById('certScore').textContent=r.score+' \u0e04\u0e30\u0e41\u0e19\u0e19';
  document.getElementById('certCorrect').textContent=r.correct+'/'+r.total+' \u0e02\u0e49\u0e2d';
  document.getElementById('certBadgeIcon').textContent=badgeIcon;document.getElementById('certBadgeLbl').textContent=badge;document.getElementById('certDate').textContent='\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48 '+r.date;
}
function printCert(){window.print();}

/* ================================================ INIT ================================================ */
window.addEventListener('DOMContentLoaded',()=>{initHeroCanvas();updateProgressTracker();showPage('home');});
window.addEventListener('resize',()=>{
  const hc=document.getElementById('heroCanvas');
  if(hc&&heroRenderer){heroRenderer.setSize(hc.parentElement.clientWidth,hc.parentElement.clientHeight);heroCam.aspect=hc.parentElement.clientWidth/hc.parentElement.clientHeight;heroCam.updateProjectionMatrix();}
});
/* Dipole toggle stub for Learn page */
let showDipole=false;
function toggleDipole(){showDipole=!showDipole;document.getElementById('btnDipole').classList.toggle('active',showDipole);loadShape(currentShape);}
