export function getComaSeperatedVlanListString(vlanList) {
    const comaSeperatedVlanListString = vlanList.map((v) => {
        if (v == "EMPTYVLAN") return `''`;
        return `'${v}'`;
    }).join(",");

    return comaSeperatedVlanListString;
}
