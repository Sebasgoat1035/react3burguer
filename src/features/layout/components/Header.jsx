import React from "react";
import { NavLink } from "react-router-dom";

import { AppBar, Toolbar, Button, Badge } from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteIcon from "@mui/icons-material/Favorite";

export const Header = ({ carrito, favoritos }) => {
  return (
    <AppBar position="static" sx={{ backgroundColor: "orange" }}>
      <Toolbar sx={{ justifyContent: "center" }}>

        <Button color="inherit" component={NavLink} to="/" startIcon={<HomeIcon />}>
          Inicio
        </Button>

        <Button color="inherit" component={NavLink} to="/articles">
          Artículos
        </Button>

        <Button color="inherit" component={NavLink} to="/offers">
          Ofertas
        </Button>

        <Button color="inherit" component={NavLink} to="/myaccount" startIcon={<PersonIcon />}>
          Mi Cuenta
        </Button>

        <Button color="inherit" component={NavLink} to="/mybuys">
          <Badge badgeContent={carrito} color="error">
            <ShoppingCartIcon />
          </Badge>
        </Button>

        <Button color="inherit" component={NavLink} to="/myfavorites">
          <Badge badgeContent={favoritos} color="error">
            <FavoriteIcon />
          </Badge>
        </Button>

      </Toolbar>
    </AppBar>
  );
};