"use client";
import React, { useEffect, useState } from "react";
import { InputBase, Paper, IconButton, Drawer, Skeleton, TablePagination, Badge } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import Form from "../form/form";
import { createCP, queryAll } from "../../_api/captivePortal";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import { CPCard } from "./CPCard";

export function CaptivePortalListing({
  onSelect= (cp) => {},
  disableCreate = false,
  selectedId=null,
  onCancel=null,
  showVlans= true
}) {

  const [pageState, setPageState] = useState({
    isLoading: true,
    isFormOpen: false,
    data: [],
    total: 0,
    page: 0,
    pageSize: 10,
    keyword: ""
  });

  const handleSubmit = async (data) => {
    setPageState((old) => ({
      ...old,
      isLoading: true
    }));

    const res = await createCP(data);

    if (res && !res.error && res.data?.id) {
      setPageState((old) => ({
        ...old,
        isFormOpen: false
      }))
      openCPSHow(res.data);
      return;
    }

    ShowToast("error", "Failed to create Captive Portal.");

  }

  const openCPSHow = (data) => {
    onSelect(data);
  }

  const loadData = async () => {

    setPageState((old) => ({
      ...old,
      isLoading: true
    }))

    const req = {
      keyword: pageState.keyword,
      page: pageState.page,
      pageSize: pageState.pageSize   
    }
    const resp = await queryAll(req);

    if (resp && resp.data && resp.data.list) {
      setPageState((old) => ({
        ...old,
        isLoading: false,
        data: resp.data.list,
        total: resp.data.total
      }))
    } else {
      setPageState((old) => ({
        ...old,
        isLoading: false,
        data: []
      }))
    }

  }

  useEffect(() => {
    loadData();
  },[])

  return (
    <>
        <div className="px-2" >
          <div className="flex flex-col items-stretch justify-between pb-3" >
            <div className="flex flex-row items-center justify-between px-3 py-1">
              {
                onCancel && (
                  <div>
                    <LoadingButton
                      type="button"
                      loading={pageState.isLoading}
                      disabled={pageState.isLoading}
                      variant="text"
                      size="small"
                      startIcon={<Icon icon="ic:round-arrow-back-ios-new" />}
                      onClick={onCancel}
                      color="warning"
                    >
                      Back
                    </LoadingButton>
                  </div>
                )
              }
              <div >
                <h1 className="text-title-lg font-bold" > Captive Portals </h1>
              </div>
              <div>
                <LoadingButton 
                    loading={pageState.isLoading}
                    variant="contained"
                    onClick={() => {
                      setPageState((oldState) => ({
                        ...oldState,
                        isFormOpen: true
                      }))
                    }}
                    disabled={disableCreate}
                    startIcon={<Icon icon="material-symbols-light:add-notes-rounded" />}
                > 
                  Add&nbsp;<div className="overflow-hidden h-0 w-0 sm:h-auto sm:w-auto" >Captive Portal</div>
                </LoadingButton>
              </div>
            </div>
            <div className=" flex-1 flex flex-col sm:flex-row sm:justify-end " >
              
              <div className="" >
                <Paper className="flex-1 flex flex-row px-4 py-2" >
                  <InputBase
                        className="flex-1 sm:w-[300px]"
                        placeholder="Search"
                        inputProps={{ 'aria-label': 'Searchs' }}
                        value={pageState.keyword}
                        onChange={(inputData) => {
                          setPageState((old) => ({
                            ...old,
                            keyword: inputData.target.value
                          }))
                        }}
                    />
                    <IconButton
                      onClick={() => {loadData()}}
                    >
                        <Icon icon="icon-park-twotone:search" />
                    </IconButton>
                </Paper>
                
                {/* <div className=" h-[0.5px] bg-[#666666] sm:h-[30px] sm:w-[0.5px]" ></div> */}

                
              </div>

            </div>
          </div>
        </div>
        <div className="flex flex-col sm:gap-4" >
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-6 gap-3 px-1 sm:px-10" >
            
            {
              pageState.isLoading && (
                Array.from({ length: 5 }).map((_, index) => (
                  <Skeleton 
                    key={index} 
                    variant="rectangular" 
                    animation="wave" 
                    height={350} 
                    className="rounded-xl"
                  />
                ))
              )
            }

            {
              !pageState.isLoading && pageState.data && (
                <>
                  {/* Render Default CPs first */}
                  {pageState.data
                    .filter((data) => data.isDefault === true)
                    .map((data) => (
                      <CPCard showVlans={showVlans} isSelected={selectedId == data.id} key={data.id} cp={data} onClick={() => openCPSHow(data)} />
                    ))}

                  {/* Render Non-default CPs next */}
                  {pageState.data
                    .filter((data) => data.isDefault !== true)
                    .map((data) => (
                      <CPCard showVlans={showVlans} isSelected={selectedId == data.id} key={data.id} cp={data} onClick={() => openCPSHow(data)} />
                    ))}
                </>
              )
            }

          </div>
          {
              !pageState.isLoading && pageState.data && (
                <Paper>
                  <TablePagination
                    component="div"
                    count={pageState.total}
                    page={pageState.page}
                    onPageChange={(e, page) => { 
                      setPageState((old) => ({
                        ...old,
                        page
                      }))
                    }}
                    rowsPerPage={pageState.pageSize}
                    onRowsPerPageChange={(e) => { 
                      setPageState((old) => ({
                        ...old,
                        pageSize: parseInt(e.target.value)
                      }))
                    }}
                  />
                </Paper>
            )}

          
        </div>
        <Drawer anchor="right" open={pageState.isFormOpen}>
          <Form 
            onCancel={() => { 
              setPageState((old) => ({
                ...old,
                isFormOpen: false
              }))
            }} 
            onSubmit={handleSubmit} 
          />
        </Drawer>
    </>
  )
}