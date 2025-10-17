import users from '../../../mockdata/users'
import ProfileCard from './ProfileCard'
const ProfileList = () => {
  return (
    <div className='container my-5'>
        <h2 className='text-center text-primary'>Staff List</h2>


        <div style={{display: "flex", flexWrap: "wrap", gap: "10px"}}>
           {users.map((user,index) => (
            <ProfileCard key={index} {...user}/>
           ))}
        </div>
    </div>
    
  )
}

export default ProfileList