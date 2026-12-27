
import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

const ShopTypeList = [
  { label: "Super Market", value: "Super Market" },
  { label: "Small Shop", value: "Small Shop" },
  { label: "Sathosa", value: "Sathosa" },
];

const StopIssueList = [
  
  { label: "Product defect", value: "PRODUCT_DEFECT" },
  { label: "Product return", value: "PRODUCT_RETURN" },
  { label: "Payment issue", value: "PAYMENT_ISSUE" },
  { label: "Other", value: "OTHER" },
];

interface Props {
  type: number;
  alerts: boolean;
  func(x: string): void;
}

const Dropdownlist = ({ type, func, alerts }: Props) => {
  const [value, setValue] = useState<string | null>(null);

  return (
    <Dropdown
      style={[styles.dropdown, alerts ? styles.error : styles.normal]}
      placeholderStyle={styles.placeholderStyle}
      selectedTextStyle={styles.selectedTextStyle}
      inputSearchStyle={styles.inputSearchStyle}
      iconStyle={styles.iconStyle}
      data={type ? ShopTypeList : StopIssueList}
      maxHeight={300}
      labelField="label"
      valueField="value"
      value={value}
      placeholder="Select item"
      onChange={(item) => {
        setValue(item.value);
        func(item.value);
      }}
    />
  );
};

export default Dropdownlist;

const styles = StyleSheet.create({
  dropdown: {
    marginTop: 8,
    height: 50,
    borderWidth: 2,
    padding: 16,
    borderRadius: 14,
    backgroundColor: "white",
  },
  placeholderStyle: {
    fontFamily: "Poppins-Medium",
    fontSize: 16,
    color: "gray",
  },
  selectedTextStyle: {
    fontFamily: "Poppins-Medium",
    fontSize: 16,
    color: "gray",
  },
  iconStyle: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    fontFamily: "Poppins-Medium",
    color: "gray",
  },
  normal: {
    borderColor: "#E3E6EB",
  },
  error: {
    borderColor: "red",
  },
});
