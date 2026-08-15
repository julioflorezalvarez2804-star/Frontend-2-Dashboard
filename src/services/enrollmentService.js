import { supabase } from '../config/supabase'

export const getEnrollments = async () => {
  const { data, error } = await supabase
    .from('Enrollment')
    .select(`
      id,
      enrollment_date,
      status,
      Student ( Student_Id, first_Name, last_Name ),
      Course ( Course_id, Name, Code )
    `);

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

export const buscarEnrollmentsPorStatus = async (query) => {
  const { data, error } = await supabase
    .from('Enrollment')
    .select(`
      id,
      enrollment_date,
      status,
      Student ( Student_Id, first_Name, last_Name ),
      Course ( Course_id, Name, Code )
    `)
    .ilike('status', `%${query}%`);

  if (error) {
    throw new Error(error.message);
  }
  return data;
};