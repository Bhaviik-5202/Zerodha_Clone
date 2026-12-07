const { model } = require("mongoose");
const { EcosystemAppSchema } = require("../schemas/EcosystemAppSchema");

const EcosystemAppModel = new model("ecosystem_app", EcosystemAppSchema);

module.exports = { EcosystemAppModel };
