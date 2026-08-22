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

export const createStudent = async (student) => {
  const { data, error } = await supabase
    .from('Student')
    .insert([student])
    .select();

  if (error) {
    throw new Error(error.message);
  }
  return data[0];
};

export const updateStudent = async (studentId, student) => {
  const { data, error } = await supabase
    .from('Student')
    .update(student)
    .eq('Student_Id', studentId)
    .select();

  if (error) {
    throw new Error(error.message);
  }
  return data[0];
};

export const deleteStudent = async (studentId) => {
  const { error } = await supabase
    .from('Student')
    .delete()
    .eq('Student_Id', studentId);

  if (error) {
    throw new Error(error.message);
  }
  return true;
};                              