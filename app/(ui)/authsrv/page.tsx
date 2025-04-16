"use client";
import AuthSrvDashboard from '@/app/core/components/AuthSrv/AuthSrv';
import DefaultLayout from '@/app/core/components/Layouts/DefaultLayout';
import React from 'react'

const authsrv = () => {
  return (
    <DefaultLayout>
        <AuthSrvDashboard />
    </DefaultLayout>
  )
}

export default authsrv