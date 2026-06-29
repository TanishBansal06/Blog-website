import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'

function LogoutBtn({ className = '' }) {
    const dispatch = useDispatch()
    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
  return (
    <button
    className={`inline-flex items-center rounded-md bg-rose-500 px-4 py-2 text-sm font-medium text-white duration-200 hover:bg-rose-600 ${className}`}
    onClick={logoutHandler}
    >Logout</button>
  )
}

export default LogoutBtn
