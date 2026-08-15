import { supabase } from "../config/supabase";

export const getStudents = async () => {
  const { data, error } = await supabase
    .from('Student')
    .select('*');

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

export const buscarEstudiantesPorNombre = async (query) => {
  const { data, error } = await supabase
    .from('Student')
    .select('*')
    .or(`first_Name.ilike.%${query}%,last_Name.ilike.%${query}%`);

  if (error) {
    throw new Error(error.message);
  }
  return data;
};