import { supabase } from '../config/supabase'

const SELECT_WITH_RELATIONS = `
  id,
  enrollment_date,
  status,
  Student ( Student_Id, first_Name, last_Name ),
  Course ( Course_id, Name, Code )
`

export const getEnrollments = async () => {
  const { data, error } = await supabase
    .from('Enrollment')
    .select(SELECT_WITH_RELATIONS);

  if (error) throw new Error(error.message);
  return data;
};

export const buscarEnrollmentsPorStatus = async (query) => {
  const { data, error } = await supabase
    .from('Enrollment')
    .select(SELECT_WITH_RELATIONS)
    .ilike('status', `%${query}%`);

  if (error) throw new Error(error.message);
  return data;
};

export const createEnrollment = async (enrollment) => {
  const { data, error } = await supabase
    .from('Enrollment')
    .insert([enrollment])
    .select(SELECT_WITH_RELATIONS);

  if (error) throw new Error(error.message);
  return data[0];
};

export const updateEnrollment = async (id, enrollment) => {
  const { data, error } = await supabase
    .from('Enrollment')
    .update(enrollment)
    .eq('id', id)
    .select(SELECT_WITH_RELATIONS);

  if (error) throw new Error(error.message);
  return data[0];
};

export const deleteEnrollment = async (id) => {
  const { error } = await supabase
    .from('Enrollment')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
  return true;
};