import React from 'react'
import { backend_server } from '../../main'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './clientLogout.css'
import { useLoginState } from '../../LoginState'

const ClientLogout = () => {
  const logout_Api_url = `${backend_server}/api/v1/logout`

  const userLoginState = useLoginState()

  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      // reset OR set user login state to NULL
      userLoginState.logout()

      // Clear cookie using API
      await axios.post(logout_Api_url)

      navigate('/', { replace: true })
    } catch (error) {
      console.log(error.response)
    }
  }

  return (
    <div className='container'>
      <div className='row'>
        <div className='col text-center'>
          <img
            className='img-fluid'
            src='/LogoutImage.jpg'
            alt=''
            style={{ width: '300px' }}
          />

          <h3 className='h3'>are you sure, you want to Logout ? </h3>

          <div className='logout-actions'>
            <button className='btn btn-success btn-compact' onClick={handleLogout}>
              Yes
            </button>

            <button className='btn btn-secondary btn-compact' onClick={() => navigate(-1)}>
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClientLogout
