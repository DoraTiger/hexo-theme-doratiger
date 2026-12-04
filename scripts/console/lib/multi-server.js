'use strict';
const { booleanOptions } = require('../../utils/args');
const { serve } = require('../../utils/multi-deploy/server');
const { describe } = require('../../utils/multi-deploy/errors');

module.exports = async (hexo, args = {}) => {
    const options = booleanOptions(args, ['static']);
    try { await serve(hexo, options); }
    catch (error) { throw new Error(describe(error, hexo.config.language)); }
};
