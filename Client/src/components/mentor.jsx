import React from 'react'
import { MentorProfiles } from '../data/content';
const Mentor = () => {
  return (
    <div>
        <div>
           <p class="text-center text-lg  font-semibold  text-x text-primary mb-1">We are Here to help you  </p>
        </div>
        <div><p class="text-center text-4xl font-bold">Mentors</p>
        </div>
        
        {MentorProfiles.map((mentor) => (
          <div class="w-64 rounded-lg bg-white p-6 shadow-xl m-4">
            <img src={mentor.image} alt={mentor.name} class="w-full h-auto rounded-lg" />
            <h3 class="text-xl font-bold mt-4">{mentor.name}</h3>
            <p class="text-muted">{mentor.Role}</p>
          </div>
        ))}
        </div>
    
  )
}

export default Mentor