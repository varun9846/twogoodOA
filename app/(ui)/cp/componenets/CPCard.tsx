"use client";
import React from "react";
import { Chip, Paper, Badge } from "@mui/material";

export function CPCard({showVlans, isSelected, cp, onClick}) {

    return (
      <div 
        onClick={onClick} 
        className={`transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 cursor-pointer ${isSelected ? " outline-double outline-4 outline-primary" : ""} `}
      >
          <Paper elevation={5} className="flex flex-col !rounded-xl" >
            { cp && cp.isDefault && (
              <Badge 
                badgeContent={" Default "} 
                color="success"
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
              />
            ) }
            <div className="flex flex-col !rounded-xl overflow-hidden"  >
              <div className="" >
                  <img src={ (cp?.thumbnailURL || "/cp/no_thumbnail.jpg" )} />
              </div>
              <div className="flex flex-col" >
                  <div className="p-4" >
                      <div>
                          <span className="text-lg" >{cp?.name}</span>
                      </div>
                      <div>
                          <span className="text-sm" >{cp?.customer}</span> 
                      </div>
                  </div>
                  {
                    showVlans && (
                      <div className="flex flex-row gap-3 flex-1 overflow-scroll pb-3" >
                          {
                            (cp.vlans && cp.vlans.length > 0) && (
                              cp.vlans.map((v) => (
                                <Chip label={`${v?.vlan || ""} ${v?.vlanName || ""}`} />
                              ))
                            )
                          }
                      </div>
                    )
                  }
              </div>
            </div>
          </Paper>
      </div>
    )
}