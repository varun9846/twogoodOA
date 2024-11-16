"use client";
// @ts-nocheck
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import CardMenue from "@/app/core/components/CardMenu";
import { Icon } from '@iconify/react';
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";


export default function Sessions() {

  return (
    <>
      <DefaultLayout>
        <div className="px-2" >
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3" >
            <div>
              <h1 className="text-title-lg font-bold" > Session Management </h1>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 mt-10">
            <div className="flex flex-col gap-2" >
              <CardMenue 
                title="Session Monitoring"
                description="Active, Connected Sessions, Logout Users"
                href="/wifi/sessions/active"
              >
                <Icon icon="iconoir:timer-solid" width={30} className="text-yellow-300 dark:text-yellow-200" />
              </CardMenue>
              <CardMenue 
                title="Session History"
                description="logs, Inactive, older Sessions"
                href="/wifi/sessions/history"
              >
                <Icon icon="iconoir:internet" width={30} className="text-red dark:text-rose-300" />
              </CardMenue>
              
            </div>
          </div>
        </div>
      </DefaultLayout>
    </>
  )
}
