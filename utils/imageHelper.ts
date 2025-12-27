// const handleImageProfile = (e: React.ChangeEvent<HTMLInputElement>) => {
//   const file = e.target.files?.[0]
//   if (file) {
//     // Revoke previous object URL to avoid memory leaks
//     if (currentObjectUrl) {
//       URL.revokeObjectURL(currentObjectUrl)
//     }

//     // Create new object URL
//     const newUrl = URL.createObjectURL(file)
//     setProfileImage(newUrl)
//     setCurrentObjectUrl(newUrl)
//     setProfile(true) // trigger overlay if needed
//   }
// }