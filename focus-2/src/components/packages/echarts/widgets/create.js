import common from './common';
import bem from './bem';
export default function (sfc) {

    sfc.mixins = sfc.mixins || [];
    sfc.mixins.push(bem);
    sfc.mixins.push(common);
    return sfc;
}