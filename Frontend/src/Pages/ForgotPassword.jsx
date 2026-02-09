import React from 'react'
import BaseSubURL from '../Components/BaseSubURL'
import ResetPasswordForm from '../Components/ResetPasswordForm'

const ForgotPassword = () => {
  return (
    <>
      <BaseSubURL FormComponent={ResetPasswordForm} />
    </>
  )
}

export default ForgotPassword
