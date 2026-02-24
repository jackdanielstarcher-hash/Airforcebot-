const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

const PREFIX = "!";
const TOKEN = "PASTE_YOUR_BOT_TOKEN_HERE";

client.once("ready", () => {
  console.log(`Air Force Bot is online as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (!message.content.startsWith(PREFIX) || message.author.bot) return;

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  // !promote @user RankName
  if (command === "promote") {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageRoles))
      return message.reply("You do not have permission.");

    const member = message.mentions.members.first();
    const roleName = args.slice(1).join(" ");

    if (!member || !roleName)
      return message.reply("Usage: !promote @user RankName");

    const role = message.guild.roles.cache.find(r => r.name === roleName);
    if (!role) return message.reply("Role not found.");

    await member.roles.add(role);
    message.channel.send(`🎖️ ${member.user.tag} has been promoted to ${role.name}!`);
  }

  // !warn @user reason
  if (command === "warn") {
    if (!message.member.permissions.has(PermissionsBitField.Flags.KickMembers))
      return message.reply("No permission.");

    const member = message.mentions.members.first();
    const reason = args.slice(1).join(" ");

    if (!member || !reason)
      return message.reply("Usage: !warn @user reason");

    message.channel.send(`⚠️ ${member.user.tag} has been warned for: ${reason}`);
  }

  // !announce message
  if (command === "announce") {
    if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator))
      return message.reply("Admin only.");

    const announcement = args.join(" ");
    if (!announcement) return;

    message.channel.send(`📢 **OFFICER ANNOUNCEMENT**\n${announcement}`);
  }

  // !rank
  if (command === "rank") {
    const roles = message.member.roles.cache.map(r => r.name).join(", ");
    message.reply(`Your ranks: ${roles}`);
  }
});

client.login(TOKEN);
ccmd