import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { navbarMenuList, navbarMenuMobileList } from "../../config/page";
import Link from "next/link";
import ClearIcon from "@mui/icons-material/Clear";
import { Grid } from "@mui/material";
import { useMediaQuery, useTheme } from "@mui/material";

function NavbarComponent() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [activePage, setActivePage] = React.useState("");
  const router = useRouter();
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("xs"));

  React.useEffect(() => {
    setActivePage(router.pathname);
  }, [router.pathname]);

  const handleMenuItemClick = (page) => {
    setActivePage(page.to);
    router.push(page.to);
    setDrawerOpen(false);
  };

  return (
    <AppBar
      position="static"
      sx={{ backgroundColor: "white", color: "black", boxShadow: "none" }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ marginTop: 3 }}>
          <Box sx={{ flexGrow: 1.5 }} />
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              flexGrow: 1,
              justifyContent: "center",
            }}
          >
            <Link href="/landingPage">
              <Image
                src={"/img/logo.svg"}
                alt="logo"
                width={120}
                height={0}
                style={{ height: "auto" }}
              />
            </Link>
          </Box>
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              justifyContent: "center",
            }}
          >
            <Link href="/landingPage">
              <Image
                src={"/img/logo.svg"}
                alt="logo"
                width={100}
                height={0}
                style={{ height: "auto" }}
              />
            </Link>
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "flex", md: "none" },
              justifyContent: "flex-end",
            }}
          >
            <IconButton
              size="large"
              aria-label="menu"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={() => setDrawerOpen(true)}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="left"
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              PaperProps={{
                sx: {
                  width: "100vw",
                },
              }}
            >
              <Box role="presentation" onKeyDown={() => setDrawerOpen(false)}>
                <List>
                  <Box sx={{ width: "100%" }}>
                    <Grid
                      container
                      paddingLeft={2}
                      paddingRight={2}
                      marginTop={2}
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Grid item>
                        <Link href="/landingPage">
                          <Image
                            src={"/img/logo.svg"}
                            alt="logo"
                            width={100}
                            height={0}
                            style={{
                              height: "auto",
                            }}
                          />
                        </Link>
                      </Grid>
                      <Grid item>
                        <ClearIcon
                          sx={{
                            width: 30,
                            height: 30,
                            color: "black",
                            cursor: "pointer",
                          }}
                          onClick={() => setDrawerOpen(false)}
                        />
                      </Grid>
                    </Grid>
                  </Box>
                  <Box
                    sx={{
                      // top: 50,
                      // bottom: 0,
                      // position: "relative",
                      marginTop: 10,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      marginLeft: 2,
                    }}
                  >
                    {navbarMenuMobileList.map((page) => (
                      <ListItem key={page.label} disablePadding>
                        <Box onClick={() => handleMenuItemClick(page)}>
                          <Typography
                            sx={{
                              // my: 2,
                              color: "black",
                              my: 2.3,
                              fontWeight: activePage === page.to ? 700 : 200,
                              backgroundColor: "transparent",
                              fontSize: 30,
                              cursor: "pointer",
                            }}
                          >
                            {page.label}
                          </Typography>
                        </Box>
                      </ListItem>
                    ))}
                  </Box>
                </List>
              </Box>
            </Drawer>
          </Box>
          <Box
            sx={{
              flexGrow: 0.5,
              display: { xs: "none", md: "flex" },
              justifyContent: "flex-end",
              gap: 2,
            }}
          >
            {navbarMenuList.map((page) => (
              <Typography
                key={page.label}
                onClick={() => handleMenuItemClick(page)}
                sx={{
                  my: 2,
                  color: "black",
                  fontWeight: activePage === page.to ? 700 : 200,
                  backgroundColor: "transparent",
                  cursor: "pointer",
                  width:100
                }}
              >
                {page.label}
              </Typography>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default NavbarComponent;
