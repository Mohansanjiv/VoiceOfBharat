import { Button, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import Header from "@/pages/Header";

interface AppProps {
  toggleTheme: () => void;
}

function App ({ toggleTheme }: AppProps) {
  const { t, i18n } = useTranslation();

  return (
    <Stack spacing={3} alignItems='center' justifyContent='center' height='100vh'>
      <Typography variant='h4'>{t("welcome")}</Typography>

      <Button variant='contained' onClick={toggleTheme}>
        {t("toggleTheme")}
      </Button>

      <Button
        variant='outlined'
        onClick={() => i18n.changeLanguage(i18n.language === "en" ? "hi" : "en")}
      >
        {t("language")}
      </Button>
      <Header />
    </Stack>
  );
}

export default App;
