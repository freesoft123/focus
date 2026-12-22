import common from './common';
export default function (sfc) {

    sfc.mixins = sfc.mixins || [];
    sfc.mixins.push(common);
    return sfc;
}