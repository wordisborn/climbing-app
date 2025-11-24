export interface Area {
  id: string;
  name: string;
  level: number;
  parent_id?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Route {
  id: string;
  name: string;
  grade?: string | null;
  area_id: string;
  created_at?: string;
  updated_at?: string;
}

