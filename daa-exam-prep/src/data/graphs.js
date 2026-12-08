// Các đồ thị, mê cung dùng trong kiến thức và đề.
export const G_K1 = {
  nodes: [
    { id: 'A', x: 50, y: 50 },
    { id: 'B', x: 210, y: 35 },
    { id: 'C', x: 370, y: 55 },
    { id: 'D', x: 70, y: 200 },
    { id: 'E', x: 230, y: 190 },
    { id: 'F', x: 390, y: 205 },
  ],
  edges: [
    { u: 'A', v: 'B', w: 4 },
    { u: 'A', v: 'D', w: 3 },
    { u: 'B', v: 'D', w: 5 },
    { u: 'B', v: 'E', w: 2 },
    { u: 'B', v: 'C', w: 6 },
    { u: 'C', v: 'E', w: 7 },
    { u: 'C', v: 'F', w: 3 },
    { u: 'D', v: 'E', w: 6 },
    { u: 'E', v: 'F', w: 5 },
  ],
};

export const G_K2 = {
  nodes: [
    { id: 'A', x: 50, y: 60 },
    { id: 'B', x: 200, y: 35 },
    { id: 'C', x: 350, y: 60 },
    { id: 'D', x: 80, y: 200 },
    { id: 'E', x: 240, y: 175 },
    { id: 'F', x: 150, y: 310 },
    { id: 'G', x: 340, y: 300 },
  ],
  edges: [
    { u: 'A', v: 'B', w: 7 },
    { u: 'A', v: 'D', w: 5 },
    { u: 'B', v: 'C', w: 8 },
    { u: 'B', v: 'D', w: 9 },
    { u: 'B', v: 'E', w: 7 },
    { u: 'C', v: 'E', w: 5 },
    { u: 'D', v: 'E', w: 15 },
    { u: 'D', v: 'F', w: 6 },
    { u: 'E', v: 'F', w: 8 },
    { u: 'E', v: 'G', w: 9 },
    { u: 'F', v: 'G', w: 11 },
  ],
};

export const G_D1 = {
  nodes: [
    { id: 'A', x: 45, y: 130 },
    { id: 'B', x: 180, y: 40 },
    { id: 'C', x: 180, y: 220 },
    { id: 'D', x: 330, y: 40 },
    { id: 'E', x: 330, y: 220 },
    { id: 'F', x: 460, y: 130 },
  ],
  edges: [
    { u: 'A', v: 'B', w: 4 },
    { u: 'A', v: 'C', w: 2 },
    { u: 'B', v: 'C', w: 1 },
    { u: 'B', v: 'D', w: 5 },
    { u: 'C', v: 'D', w: 8 },
    { u: 'C', v: 'E', w: 10 },
    { u: 'D', v: 'E', w: 2 },
    { u: 'D', v: 'F', w: 6 },
    { u: 'E', v: 'F', w: 2 },
  ],
};

export const G_D2 = {
  directed: true,
  nodes: [
    { id: 'A', x: 45, y: 130 },
    { id: 'B', x: 200, y: 40 },
    { id: 'C', x: 200, y: 220 },
    { id: 'D', x: 370, y: 40 },
    { id: 'E', x: 370, y: 220 },
  ],
  edges: [
    { u: 'A', v: 'B', w: 10 },
    { u: 'A', v: 'C', w: 3 },
    { u: 'C', v: 'B', w: 4, t: 0.35 },
    { u: 'B', v: 'D', w: 2 },
    { u: 'C', v: 'D', w: 8, t: 0.3 },
    { u: 'C', v: 'E', w: 2 },
    { u: 'D', v: 'E', w: 7, t: 0.35 },
  ],
};

export const MAZE1 = {
  grid: [
    [0, 1, 0, 0, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 0, 1, 0],
    [1, 1, 0, 1, 0],
    [0, 0, 0, 1, 0],
  ],
  start: [0, 0],
  end: [4, 4],
};

export const MAZE2 = {
  grid: [
    [0, 0, 1, 0, 0, 0],
    [1, 0, 1, 0, 1, 0],
    [0, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 0, 0],
    [1, 1, 0, 0, 0, 1],
  ],
  start: [0, 0],
  end: [4, 4],
};

export const G_E1 = {
  nodes: [
    { id: 'A', x: 45, y: 125 },
    { id: 'B', x: 175, y: 40 },
    { id: 'C', x: 175, y: 215 },
    { id: 'D', x: 315, y: 40 },
    { id: 'E', x: 315, y: 215 },
    { id: 'F', x: 445, y: 125 },
  ],
  edges: [
    { u: 'A', v: 'B', w: 3 },
    { u: 'A', v: 'C', w: 1 },
    { u: 'B', v: 'C', w: 7 },
    { u: 'B', v: 'D', w: 5 },
    { u: 'B', v: 'E', w: 4 },
    { u: 'C', v: 'E', w: 2 },
    { u: 'D', v: 'E', w: 7 },
    { u: 'D', v: 'F', w: 2 },
    { u: 'E', v: 'F', w: 6 },
  ],
};

export const G_E5 = {
  nodes: [
    { id: 'S', x: 45, y: 130 },
    { id: 'A', x: 180, y: 40 },
    { id: 'B', x: 180, y: 220 },
    { id: 'C', x: 330, y: 40 },
    { id: 'D', x: 330, y: 220 },
    { id: 'T', x: 460, y: 130 },
  ],
  edges: [
    { u: 'S', v: 'A', w: 7 },
    { u: 'S', v: 'B', w: 2 },
    { u: 'A', v: 'B', w: 3 },
    { u: 'A', v: 'C', w: 4 },
    { u: 'B', v: 'C', w: 9, t: 0.3 },
    { u: 'B', v: 'D', w: 8 },
    { u: 'C', v: 'D', w: 1 },
    { u: 'C', v: 'T', w: 6 },
    { u: 'D', v: 'T', w: 3 },
  ],
};

export const MAZE3 = {
  grid: [
    [0, 0, 0, 1, 0],
    [1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 0, 1, 0],
  ],
  start: [0, 0],
  end: [4, 4],
};

// Đồ thị 6 thành phố của slide 7 (Find path): đi từ 1 đến 4.
export const G_PATH_EDGES = [[1, 2], [2, 3], [3, 4], [1, 6], [2, 6], [6, 5], [5, 3]];
export const G_PATH = {
  nodes: [
    { id: '1', x: 50, y: 50 },
    { id: '2', x: 200, y: 50 },
    { id: '3', x: 350, y: 50 },
    { id: '6', x: 125, y: 180 },
    { id: '5', x: 275, y: 180 },
    { id: '4', x: 440, y: 160 },
  ],
  edges: G_PATH_EDGES.map(([u, v]) => ({ u: String(u), v: String(v) })),
};

// Đồ thị cho đề Prim.
export const G_PRIM = {
  nodes: [
    { id: 'A', x: 50, y: 120 },
    { id: 'B', x: 180, y: 40 },
    { id: 'C', x: 330, y: 40 },
    { id: 'D', x: 180, y: 210 },
    { id: 'E', x: 330, y: 210 },
    { id: 'F', x: 450, y: 125 },
  ],
  edges: [
    { u: 'A', v: 'B', w: 6 },
    { u: 'A', v: 'D', w: 4 },
    { u: 'B', v: 'C', w: 5 },
    { u: 'B', v: 'D', w: 3 },
    { u: 'B', v: 'E', w: 7 },
    { u: 'C', v: 'E', w: 2 },
    { u: 'C', v: 'F', w: 8 },
    { u: 'D', v: 'E', w: 9 },
    { u: 'E', v: 'F', w: 4 },
  ],
};
