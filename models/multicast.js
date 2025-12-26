const exportFunction = module.exports = {};
const MDNS = require('mdns-js');

exportFunction.createBrowser = async (deviceSearch)=>{

    const MDNS = require('mdns-js');
    const MDNSBrowser = await MDNS.createBrowser(MDNS.tcp(`${deviceSearch}`)).discover();
    return MDNSBrowser;
}

  