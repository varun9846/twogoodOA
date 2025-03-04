"use client";
import AuthSrvDashboard from '@/app/core/components/AuthSrv/AuthSrv';
import Breadcrumb from '@/app/core/components/Breadcrumbs/Breadcrumb';
import DefaultLayout from '@/app/core/components/Layouts/DefaultLayout';
import React from 'react'

const authsrv = () => {
  return (
    <DefaultLayout>
        <Breadcrumb />
        <AuthSrvDashboard />
    </DefaultLayout>
  )
}

export default authsrv