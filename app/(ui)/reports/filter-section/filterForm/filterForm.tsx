// @ts-nocheck
"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Paper } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import Select from "@/app/core/components/Select";
import { confirmAlert } from "react-confirm-alert";
import { vlansQueryAll } from "@/app/(ui)/_api/vlans";
import { formatToOptions,formatNestedToOptions } from "@/app/core/utils/utils";
import Datepicker from "react-tailwindcss-datepicker";
import moment from "moment";
import { useSearchParams, useRouter } from "next/navigation";
import { vlanGroupQueryAll } from "@/app/(ui)/_api/vlanGroup";
import { useSession } from "next-auth/react";
import { userFindOne } from "@/app/(ui)/_api/users";

export default ({ isRoleUser = true }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");

  const [selectedVlan, setSelectedVlan] = useState(null);
  const [selectedVlanGroup, setSelectedVlanGroup] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [vlanOptionsState, setVlanOptionsState] = useState({
    options: [],
    isLoading: true
  });
  const [vlanGroups, setVlanGroups] = useState({
    options: [],
    isLoading: true
  });
  const [dateRange, setDateRange] = useState({
    startDate: moment(new Date()).format("yyyy-MM-DD"),
    endDate: moment(new Date()).format("yyyy-MM-DD")
  });

  const { handleSubmit } = useForm();
  const { data: session } = useSession();

  useEffect(() => {
    loadVlans();
    loadVlanGroup();
  }, []);

  const loadVlans = async () => {
    const req = {
      noPagination: true,
      noUserVlan: false,
      onlyUserVlans: true
    };
    let res = await vlansQueryAll(req);
    if (res) {
      const options = formatToOptions(res.list, {
        valueColumn: "vlan",
        nameColumn: "vlanName",
        isIdWithNameLabel: true
      });
      setVlanOptionsState({
        options,
        isLoading: false
      });
    } else {
      setVlanOptionsState({
        options: [],
        isLoading: false
      });
    }
  };

  // const loadVlanGroup = async () => {
  //   const req = {
  //     noPagination: true,
  //     includeVlans: false
  //   };
  //  if (isRoleUser && session && session.user && session.user.id) {
  //     const res = await userFindOne({ id: session.user.id }); 
  //     if (res) {
  //     const options = formatToOptions(res.list, {
  //       valueColumn: "id",
  //       nameColumn: "name",
  //       isIdWithNameLabel: false
  //     });
  //     setVlanGroups({
  //       options,
  //       isLoading: false
  //     });
  //   } else {
  //     setVlanGroups({
  //       options: [],
  //       isLoading: false
  //     });
  //   }
  // }
  // };

 const loadVlanGroup = async () => {
    // For normal users, load only their assigned VLAN groups
    if (isRoleUser && session && session.user && session.user.id) {
      const res = await userFindOne({ id: session.user.id });
      const user = res?.list;
      const userVlanGroups = user?.vlanGroups || [];

      const options = formatNestedToOptions(userVlanGroups, "vlanGroup", {
        valueColumn: "id",
        nameColumn: "name",
        isIdWithNameLabel: false
      });

      setVlanGroups({
        options,
        isLoading: false
      });
      return;
    }

    // For admins / non-user roles, load all VLAN groups
    const req = {
      noPagination: true,
      includeVlans: false
    };
    let res = await vlanGroupQueryAll(req);
    if (res) {
      const options = formatToOptions(res.list, {
        valueColumn: "id",
        nameColumn: "name",
        isIdWithNameLabel: false
      });
      setVlanGroups({
        options,
        isLoading: false
      });
    } else {
      setVlanGroups({
        options: [],
        isLoading: false
      });
    }
  };



  const proccess = async () => {
    if (dateRange.endDate != null && dateRange.startDate != null) {
      if (!selectedVlan && !selectedVlanGroup) {
        confirmAlert({
          message: "Select A Vlan or Vlan Group From Filter.",
          buttons: [{ label: "OK" }]
        });
        return;
      }

      setIsSubmitting(true);
      // Build the final URL

      let redirectUrl = `${nextPath}?from=${dateRange.startDate}&to=${dateRange.endDate}`;

      if (selectedVlan) redirectUrl += `&vlan=${selectedVlan.value}`;
      if (selectedVlanGroup)
        redirectUrl += `&vlanGroup=${selectedVlanGroup.value}`;

      router.push(redirectUrl); // Redirect with params
      setIsSubmitting(false);
    } else {
      confirmAlert({
        message: "Select Date Range to search.",
        buttons: [
          {
            label: "Ok"
          }
        ]
      });
    }
  };

  const handleVlanGroupSelectChange = (selectedOption) => {
    setSelectedVlanGroup(selectedOption);
  };

  const handleVlanSelectChange = (selectedOption) => {
    setSelectedVlan(selectedOption);
  };

  const handleDateRangeChange = (newValue) => {
    setDateRange(newValue);
  };

  return (
    <form
      className="flex flex-1 flex-col justify-center"
      onSubmit={handleSubmit(proccess)}
    >
      <div className="flex flex-1 flex-col p-2 gap-3">
        <Paper variant="outlined">
          <Datepicker
            value={dateRange}
            onChange={handleDateRangeChange}
            readOnly={true}
            popoverDirection="down"
          />
        </Paper>
        <div
          className={`grid ${"grid-cols-2"} gap-3`}
        >
          { (
            <Select
              value={selectedVlanGroup}
              placeholder={"Search by Vlan Group"}
              onChange={handleVlanGroupSelectChange}
              options={vlanGroups.options}
              isLoading={vlanGroups.isLoading}
              closeMenuOnSelect={true}
              isClearable
              isDisabled={!!selectedVlan}
            />
          )}

          <Select
            value={selectedVlan}
            placeholder={"Search by Vlan"}
            onChange={handleVlanSelectChange}
            options={vlanOptionsState.options}
            isLoading={vlanOptionsState.isLoading}
            closeMenuOnSelect={true}
            isClearable
            isDisabled={!!selectedVlanGroup}
          />
        </div>
      </div>
      <div className="flex flex-row justify-start gap-2 p-2">
        <LoadingButton
          type="submit"
          loading={isSubmitting}
          disabled={isSubmitting}
          variant="contained"
          size="small"
          startIcon={<Icon icon="fluent-mdl2:generate" />}
        >
          Generate Report
        </LoadingButton>
      </div>
    </form>
  );
};
