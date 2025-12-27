// const saveEducationEdit = async () => {
//   if (editingEduId === null) return

//   const updatedEdu = {
//     start_date: editEduStart,
//     end_date: editEduEnd,
//     degree: editEduDegree,
//     school: editEduSchool,
//   }

//   const savedEdu = await updateEducation(editingEduId, updatedEdu)

//   setEducations(
//     educations.map(edu =>
//       edu.id === editingEduId ? savedEdu : edu
//     )
//   )

//   setEditingEduId(null)
// }
