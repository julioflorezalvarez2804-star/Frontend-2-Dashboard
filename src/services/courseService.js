import { supabase } from '../config/supabase'

export const getCourses = async () => {
  const { data, error } = await supabase
    .from('Course')
    .select('*');

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

export const buscarCursosPorNombre = async (query) => {
  const { data, error } = await supabase
    .from('Course')
    .select('*')
    .or(`Name.ilike.%${query}%,Code.ilike.%${query}%`);

  if (error) {
    throw new Error(error.message);
  }
  return data;
};