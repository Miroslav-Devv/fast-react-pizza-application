import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAddress } from "../../services/apiGeocoding";
import { loadFromStorage } from "../../utils/helpers";

function getPosition() {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
}

export const fetchAddress = createAsyncThunk("user/fetchAddress", async () => {
  const positionObj = await getPosition();

  const position = {
    latitude: positionObj.coords.latitude,
    longitude: positionObj.coords.longitude,
  };

  const addressObj = await getAddress(position);
  const address = [
    addressObj?.locality,
    addressObj?.city,
    addressObj?.postcode,
    addressObj?.countryName,
  ]
    .filter(Boolean)
    .join(", ");

  return { position, address };
});

const savedName = loadFromStorage("username", "");

const initialState = {
  username: typeof savedName === "string" ? savedName : "",
  status: "idle",
  position: null,
  address: "",
  error: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateName: (state, action) => {
      state.username = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddress.pending, (state) => {
        state.status = "loading";
        state.error = "";
      })
      .addCase(fetchAddress.fulfilled, (state, action) => {
        state.status = "idle";
        state.error = "";
        state.position = action.payload.position;
        state.address = action.payload.address;
      })
      .addCase(fetchAddress.rejected, (state, action) => {
        state.status = "error";
        state.error =
          action.error.message ||
          "Couldn't get your location. Please enter your address manually.";
      });
  },
});

export const { updateName } = userSlice.actions;

export default userSlice.reducer;
