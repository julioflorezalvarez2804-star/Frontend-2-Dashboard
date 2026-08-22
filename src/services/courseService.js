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

export const createCourse = async (course) => {
  const { data, error } = await supabase.from('Course').insert([course]).select();
  if (error) throw new Error(error.message);
  return data[0];
};

export const updateCourse = async (courseId, course) => {
  const { data, error } = await supabase.from('Course').update(course).eq('Course_id', courseId).select();
  if (error) throw new Error(error.message);
  return data[0];
};

export const deleteCourse = async (courseId) => {
  const { error } = await supabase.from('Course').delete().eq('Course_id', courseId);
  if (error) throw new Error(error.message);
  return true;
};