import { Card, CardContent, Typography, Box } from "@mui/material";

export default function SummaryCards({ employees }: any) {
  const total = employees.length;
  const active = employees.filter((e: any) => e.active).length;
  const inactive = total - active;

  const cards = [
    { label: "Total Employees", value: total },
    { label: "Active", value: active },
    { label: "Inactive", value: inactive },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        flexWrap: "wrap",
        mb: 3,
      }}
    >
      {cards.map((c, i) => (
        <Card key={i} sx={{ flex: "1 1 250px" }}>
          <CardContent>
            <Typography variant="h6">{c.label}</Typography>
            <Typography variant="h4">{c.value}</Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
