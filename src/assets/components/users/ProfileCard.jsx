import "./Profile.css"
const ProfileCard = ({fullname,job,branch,profileImg}) => {
    
  return (
    <div className="card">
        <img src={profileImg || "https://i.pinimg.com/originals/1b/ce/7f/1bce7f8de54badceab956388e109d044.jpg"} alt="" />

        <h3>{fullname || "No Name"}</h3>
        <p>{job || "No Job"}</p>
        <p>{branch || "No Branch"}</p>
    </div>
  )
}

export default ProfileCard