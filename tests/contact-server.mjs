// Servidor local isolado para o teste no Orca. Nenhuma credencial real é necessária.
import { spawn } from "node:child_process";
import { createServer } from "node:http";

const provider = createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  const { reply_to: email } = JSON.parse(body);
  if (email === "timeout@example.test") return;
  if (email === "network@example.test") return res.destroy();
  if (email === "success@example.test") {
    return res.end(JSON.stringify({ id: "test-id" }));
  }
  res.writeHead(422);
  res.end(
    JSON.stringify({
      name: "validation_error",
      statusCode: 422,
      message: `Invalid address ${email} for Test Contact, key ${req.headers.authorization}`,
    })
  );
});

provider.listen(0, "127.0.0.1", () => {
  const app = spawn("node_modules/.bin/next", ["dev", "-H", "localhost", "-p", "3947"], {
    stdio: "inherit",
    env: {
      ...process.env,
      RESEND_BASE_URL: `http://127.0.0.1:${provider.address().port}`,
      RESEND_API_KEY: "re_test_contact_only",
      CONTACT_FROM_EMAIL: "from@example.test",
      CONTACT_TO_EMAIL: "to@example.test",
    },
  });
  app.on("exit", () => process.exit(1));
});
