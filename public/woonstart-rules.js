/* Generated from existing WoonStart affordability.ts + woonquotes-2026.json. Source SHA256 86b4382dfb5631561739bc2111e7403dae815d2d1333153c9c55bf5c80b8ee83. Do not edit generated calculations. */
(function(){const exports={};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_FIXED_INTEREST_YEARS = exports.DEFAULT_INTEREST_RATE = void 0;
exports.getIndicativeEnergyLabelBonus = getIndicativeEnergyLabelBonus;
exports.calculateAffordability = calculateAffordability;
const woonquotes2026 = {
    "regular": [
        {
            "minIncome": 0,
            "maxIncome": 30000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.155
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.237
                }
            ]
        },
        {
            "minIncome": 30000,
            "maxIncome": 31000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.155
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.237
                }
            ]
        },
        {
            "minIncome": 31000,
            "maxIncome": 32000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.162
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.251
                }
            ]
        },
        {
            "minIncome": 32000,
            "maxIncome": 33000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.264
                }
            ]
        },
        {
            "minIncome": 33000,
            "maxIncome": 34000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.274
                }
            ]
        },
        {
            "minIncome": 34000,
            "maxIncome": 35000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 35000,
            "maxIncome": 36000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 36000,
            "maxIncome": 37000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 37000,
            "maxIncome": 38000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 38000,
            "maxIncome": 39000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 39000,
            "maxIncome": 40000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 40000,
            "maxIncome": 41000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 41000,
            "maxIncome": 42000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 42000,
            "maxIncome": 43000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 43000,
            "maxIncome": 44000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 44000,
            "maxIncome": 45000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 45000,
            "maxIncome": 46000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 46000,
            "maxIncome": 47000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 47000,
            "maxIncome": 48000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 48000,
            "maxIncome": 49000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 49000,
            "maxIncome": 50000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 50000,
            "maxIncome": 51000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 51000,
            "maxIncome": 52000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 52000,
            "maxIncome": 53000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 53000,
            "maxIncome": 54000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 54000,
            "maxIncome": 55000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 55000,
            "maxIncome": 56000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 56000,
            "maxIncome": 57000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 57000,
            "maxIncome": 58000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 58000,
            "maxIncome": 59000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 59000,
            "maxIncome": 60000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 60000,
            "maxIncome": 61000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 61000,
            "maxIncome": 62000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 62000,
            "maxIncome": 63000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 63000,
            "maxIncome": 64000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.189
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 64000,
            "maxIncome": 65000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.189
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 65000,
            "maxIncome": 66000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 66000,
            "maxIncome": 67000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 67000,
            "maxIncome": 68000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.281
                }
            ]
        },
        {
            "minIncome": 68000,
            "maxIncome": 69000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.282
                }
            ]
        },
        {
            "minIncome": 69000,
            "maxIncome": 70000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.283
                }
            ]
        },
        {
            "minIncome": 70000,
            "maxIncome": 71000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.285
                }
            ]
        },
        {
            "minIncome": 71000,
            "maxIncome": 72000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.287
                }
            ]
        },
        {
            "minIncome": 72000,
            "maxIncome": 73000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.289
                }
            ]
        },
        {
            "minIncome": 73000,
            "maxIncome": 74000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.292
                }
            ]
        },
        {
            "minIncome": 74000,
            "maxIncome": 75000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.293
                }
            ]
        },
        {
            "minIncome": 75000,
            "maxIncome": 76000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.295
                }
            ]
        },
        {
            "minIncome": 76000,
            "maxIncome": 77000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.297
                }
            ]
        },
        {
            "minIncome": 77000,
            "maxIncome": 78000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.299
                }
            ]
        },
        {
            "minIncome": 78000,
            "maxIncome": 79000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.301
                }
            ]
        },
        {
            "minIncome": 79000,
            "maxIncome": 80000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.302
                }
            ]
        },
        {
            "minIncome": 80000,
            "maxIncome": 81000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.303
                }
            ]
        },
        {
            "minIncome": 81000,
            "maxIncome": 82000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.304
                }
            ]
        },
        {
            "minIncome": 82000,
            "maxIncome": 83000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.305
                }
            ]
        },
        {
            "minIncome": 83000,
            "maxIncome": 84000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.306
                }
            ]
        },
        {
            "minIncome": 84000,
            "maxIncome": 85000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.306
                }
            ]
        },
        {
            "minIncome": 85000,
            "maxIncome": 86000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.307
                }
            ]
        },
        {
            "minIncome": 86000,
            "maxIncome": 87000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.307
                }
            ]
        },
        {
            "minIncome": 87000,
            "maxIncome": 88000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.308
                }
            ]
        },
        {
            "minIncome": 88000,
            "maxIncome": 89000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.308
                }
            ]
        },
        {
            "minIncome": 89000,
            "maxIncome": 90000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.308
                }
            ]
        },
        {
            "minIncome": 90000,
            "maxIncome": 91000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.309
                }
            ]
        },
        {
            "minIncome": 91000,
            "maxIncome": 92000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.309
                }
            ]
        },
        {
            "minIncome": 92000,
            "maxIncome": 93000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.31
                }
            ]
        },
        {
            "minIncome": 93000,
            "maxIncome": 94000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.31
                }
            ]
        },
        {
            "minIncome": 94000,
            "maxIncome": 95000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.31
                }
            ]
        },
        {
            "minIncome": 95000,
            "maxIncome": 96000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.31
                }
            ]
        },
        {
            "minIncome": 96000,
            "maxIncome": 97000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.31
                }
            ]
        },
        {
            "minIncome": 97000,
            "maxIncome": 98000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.311
                }
            ]
        },
        {
            "minIncome": 98000,
            "maxIncome": 99000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.311
                }
            ]
        },
        {
            "minIncome": 99000,
            "maxIncome": 100000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.312
                }
            ]
        },
        {
            "minIncome": 100000,
            "maxIncome": 101000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.305
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.312
                }
            ]
        },
        {
            "minIncome": 101000,
            "maxIncome": 102000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.305
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.312
                }
            ]
        },
        {
            "minIncome": 102000,
            "maxIncome": 103000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.305
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.313
                }
            ]
        },
        {
            "minIncome": 103000,
            "maxIncome": 104000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.313
                }
            ]
        },
        {
            "minIncome": 104000,
            "maxIncome": 105000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.313
                }
            ]
        },
        {
            "minIncome": 105000,
            "maxIncome": 106000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.314
                }
            ]
        },
        {
            "minIncome": 106000,
            "maxIncome": 107000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.307
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.314
                }
            ]
        },
        {
            "minIncome": 107000,
            "maxIncome": 108000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.307
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.315
                }
            ]
        },
        {
            "minIncome": 108000,
            "maxIncome": 109000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.315
                }
            ]
        },
        {
            "minIncome": 109000,
            "maxIncome": 110000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.315
                }
            ]
        },
        {
            "minIncome": 110000,
            "maxIncome": 111000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.315
                }
            ]
        },
        {
            "minIncome": 111000,
            "maxIncome": 112000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.316
                }
            ]
        },
        {
            "minIncome": 112000,
            "maxIncome": 113000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.309
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.316
                }
            ]
        },
        {
            "minIncome": 113000,
            "maxIncome": 114000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.309
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.317
                }
            ]
        },
        {
            "minIncome": 114000,
            "maxIncome": 115000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.309
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.317
                }
            ]
        },
        {
            "minIncome": 115000,
            "maxIncome": 116000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.31
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.317
                }
            ]
        },
        {
            "minIncome": 116000,
            "maxIncome": 117000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.31
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.317
                }
            ]
        },
        {
            "minIncome": 117000,
            "maxIncome": 118000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.318
                }
            ]
        },
        {
            "minIncome": 118000,
            "maxIncome": 119000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.318
                }
            ]
        },
        {
            "minIncome": 119000,
            "maxIncome": 120000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.305
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.312
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.319
                }
            ]
        },
        {
            "minIncome": 120000,
            "maxIncome": 121000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.305
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.313
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.319
                }
            ]
        },
        {
            "minIncome": 121000,
            "maxIncome": 122000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.313
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.32
                }
            ]
        },
        {
            "minIncome": 122000,
            "maxIncome": 123000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.314
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.32
                }
            ]
        },
        {
            "minIncome": 123000,
            "maxIncome": 124000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.307
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.314
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.321
                }
            ]
        },
        {
            "minIncome": 124000,
            "maxIncome": 125000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.315
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.321
                }
            ]
        },
        {
            "minIncome": 125000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.315
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.322
                }
            ]
        }
    ],
    "regular-box3": [
        {
            "minIncome": 0,
            "maxIncome": 30000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.14
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.142
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.145
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.147
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.149
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.151
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.152
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.154
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.156
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.157
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.158
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.16
                }
            ]
        },
        {
            "minIncome": 30000,
            "maxIncome": 31000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.14
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.142
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.145
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.147
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.149
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.151
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.152
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.154
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.156
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.157
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.158
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.16
                }
            ]
        },
        {
            "minIncome": 31000,
            "maxIncome": 32000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.145
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.148
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.15
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.152
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.154
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.156
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.158
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.16
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.163
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.166
                }
            ]
        },
        {
            "minIncome": 32000,
            "maxIncome": 33000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.15
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.153
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.155
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.157
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.16
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.162
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.163
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.168
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.17
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.171
                }
            ]
        },
        {
            "minIncome": 33000,
            "maxIncome": 34000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.153
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.156
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.158
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.163
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.168
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.17
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.172
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.175
                }
            ]
        },
        {
            "minIncome": 34000,
            "maxIncome": 35000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.156
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.158
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.163
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.177
                }
            ]
        },
        {
            "minIncome": 35000,
            "maxIncome": 36000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.157
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.16
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.162
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.179
                }
            ]
        },
        {
            "minIncome": 36000,
            "maxIncome": 37000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 37000,
            "maxIncome": 38000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 38000,
            "maxIncome": 39000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 39000,
            "maxIncome": 40000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 40000,
            "maxIncome": 41000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 41000,
            "maxIncome": 42000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 42000,
            "maxIncome": 43000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 43000,
            "maxIncome": 44000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 44000,
            "maxIncome": 45000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 45000,
            "maxIncome": 46000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 46000,
            "maxIncome": 47000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 47000,
            "maxIncome": 48000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 48000,
            "maxIncome": 49000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 49000,
            "maxIncome": 50000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 50000,
            "maxIncome": 51000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 51000,
            "maxIncome": 52000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 52000,
            "maxIncome": 53000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 53000,
            "maxIncome": 54000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.162
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 54000,
            "maxIncome": 55000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.159
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.162
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.181
                }
            ]
        },
        {
            "minIncome": 55000,
            "maxIncome": 56000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.16
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.163
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.168
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.17
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.172
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.182
                }
            ]
        },
        {
            "minIncome": 56000,
            "maxIncome": 57000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.163
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.168
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.183
                }
            ]
        },
        {
            "minIncome": 57000,
            "maxIncome": 58000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.161
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.184
                }
            ]
        },
        {
            "minIncome": 58000,
            "maxIncome": 59000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.162
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.17
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.172
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.184
                }
            ]
        },
        {
            "minIncome": 59000,
            "maxIncome": 60000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.163
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.168
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.17
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.185
                }
            ]
        },
        {
            "minIncome": 60000,
            "maxIncome": 61000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.163
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.186
                }
            ]
        },
        {
            "minIncome": 61000,
            "maxIncome": 62000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.172
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.186
                }
            ]
        },
        {
            "minIncome": 62000,
            "maxIncome": 63000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.164
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.17
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.172
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.187
                }
            ]
        },
        {
            "minIncome": 63000,
            "maxIncome": 64000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.165
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.168
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.188
                }
            ]
        },
        {
            "minIncome": 64000,
            "maxIncome": 65000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.166
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.189
                }
            ]
        },
        {
            "minIncome": 65000,
            "maxIncome": 66000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.17
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.172
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.19
                }
            ]
        },
        {
            "minIncome": 66000,
            "maxIncome": 67000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.167
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.17
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.191
                }
            ]
        },
        {
            "minIncome": 67000,
            "maxIncome": 68000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.168
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.171
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.174
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.189
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.192
                }
            ]
        },
        {
            "minIncome": 68000,
            "maxIncome": 69000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.169
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.189
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.193
                }
            ]
        },
        {
            "minIncome": 69000,
            "maxIncome": 70000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.17
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.195
                }
            ]
        },
        {
            "minIncome": 70000,
            "maxIncome": 71000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.172
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.197
                }
            ]
        },
        {
            "minIncome": 71000,
            "maxIncome": 72000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.173
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.176
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.198
                }
            ]
        },
        {
            "minIncome": 72000,
            "maxIncome": 73000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.175
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.189
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.2
                }
            ]
        },
        {
            "minIncome": 73000,
            "maxIncome": 74000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.177
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.202
                }
            ]
        },
        {
            "minIncome": 74000,
            "maxIncome": 75000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.178
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.204
                }
            ]
        },
        {
            "minIncome": 75000,
            "maxIncome": 76000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.18
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.206
                }
            ]
        },
        {
            "minIncome": 76000,
            "maxIncome": 77000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.181
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.184
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.207
                }
            ]
        },
        {
            "minIncome": 77000,
            "maxIncome": 78000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.209
                }
            ]
        },
        {
            "minIncome": 78000,
            "maxIncome": 79000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.183
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.21
                }
            ]
        },
        {
            "minIncome": 79000,
            "maxIncome": 80000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.211
                }
            ]
        },
        {
            "minIncome": 80000,
            "maxIncome": 81000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.189
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.213
                }
            ]
        },
        {
            "minIncome": 81000,
            "maxIncome": 82000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.214
                }
            ]
        },
        {
            "minIncome": 82000,
            "maxIncome": 83000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.187
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.215
                }
            ]
        },
        {
            "minIncome": 83000,
            "maxIncome": 84000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.216
                }
            ]
        },
        {
            "minIncome": 84000,
            "maxIncome": 85000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.189
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.217
                }
            ]
        },
        {
            "minIncome": 85000,
            "maxIncome": 86000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.218
                }
            ]
        },
        {
            "minIncome": 86000,
            "maxIncome": 87000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.219
                }
            ]
        },
        {
            "minIncome": 87000,
            "maxIncome": 88000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.191
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.219
                }
            ]
        },
        {
            "minIncome": 88000,
            "maxIncome": 89000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.22
                }
            ]
        },
        {
            "minIncome": 89000,
            "maxIncome": 90000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.221
                }
            ]
        },
        {
            "minIncome": 90000,
            "maxIncome": 91000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.222
                }
            ]
        },
        {
            "minIncome": 91000,
            "maxIncome": 92000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.223
                }
            ]
        },
        {
            "minIncome": 92000,
            "maxIncome": 93000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.223
                }
            ]
        },
        {
            "minIncome": 93000,
            "maxIncome": 94000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.224
                }
            ]
        },
        {
            "minIncome": 94000,
            "maxIncome": 95000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.225
                }
            ]
        },
        {
            "minIncome": 95000,
            "maxIncome": 96000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.196
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.225
                }
            ]
        },
        {
            "minIncome": 96000,
            "maxIncome": 97000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.225
                }
            ]
        },
        {
            "minIncome": 97000,
            "maxIncome": 98000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.226
                }
            ]
        },
        {
            "minIncome": 98000,
            "maxIncome": 99000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.227
                }
            ]
        },
        {
            "minIncome": 99000,
            "maxIncome": 100000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.227
                }
            ]
        },
        {
            "minIncome": 100000,
            "maxIncome": 101000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.228
                }
            ]
        },
        {
            "minIncome": 101000,
            "maxIncome": 102000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.229
                }
            ]
        },
        {
            "minIncome": 102000,
            "maxIncome": 103000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.229
                }
            ]
        },
        {
            "minIncome": 103000,
            "maxIncome": 104000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.23
                }
            ]
        },
        {
            "minIncome": 104000,
            "maxIncome": 105000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.231
                }
            ]
        },
        {
            "minIncome": 105000,
            "maxIncome": 106000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.231
                }
            ]
        },
        {
            "minIncome": 106000,
            "maxIncome": 107000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.232
                }
            ]
        },
        {
            "minIncome": 107000,
            "maxIncome": 108000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.232
                }
            ]
        },
        {
            "minIncome": 108000,
            "maxIncome": 109000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.233
                }
            ]
        },
        {
            "minIncome": 109000,
            "maxIncome": 110000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.233
                }
            ]
        },
        {
            "minIncome": 110000,
            "maxIncome": 111000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.234
                }
            ]
        },
        {
            "minIncome": 111000,
            "maxIncome": 112000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.234
                }
            ]
        },
        {
            "minIncome": 112000,
            "maxIncome": 113000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.235
                }
            ]
        },
        {
            "minIncome": 113000,
            "maxIncome": 114000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.235
                }
            ]
        },
        {
            "minIncome": 114000,
            "maxIncome": 115000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.235
                }
            ]
        },
        {
            "minIncome": 115000,
            "maxIncome": 116000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.236
                }
            ]
        },
        {
            "minIncome": 116000,
            "maxIncome": 117000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.236
                }
            ]
        },
        {
            "minIncome": 117000,
            "maxIncome": 118000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.237
                }
            ]
        },
        {
            "minIncome": 118000,
            "maxIncome": 119000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.237
                }
            ]
        },
        {
            "minIncome": 119000,
            "maxIncome": 120000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.237
                }
            ]
        },
        {
            "minIncome": 120000,
            "maxIncome": 121000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.238
                }
            ]
        },
        {
            "minIncome": 121000,
            "maxIncome": 122000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.238
                }
            ]
        },
        {
            "minIncome": 122000,
            "maxIncome": 123000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.238
                }
            ]
        },
        {
            "minIncome": 123000,
            "maxIncome": 124000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.239
                }
            ]
        },
        {
            "minIncome": 124000,
            "maxIncome": 125000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.239
                }
            ]
        },
        {
            "minIncome": 125000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.24
                }
            ]
        }
    ],
    "aow": [
        {
            "minIncome": 0,
            "maxIncome": 29000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.189
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.217
                }
            ]
        },
        {
            "minIncome": 29000,
            "maxIncome": 30000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.189
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.194
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.217
                }
            ]
        },
        {
            "minIncome": 30000,
            "maxIncome": 31000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.229
                }
            ]
        },
        {
            "minIncome": 31000,
            "maxIncome": 32000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.241
                }
            ]
        },
        {
            "minIncome": 32000,
            "maxIncome": 33000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.252
                }
            ]
        },
        {
            "minIncome": 33000,
            "maxIncome": 34000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.26
                }
            ]
        },
        {
            "minIncome": 34000,
            "maxIncome": 35000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.267
                }
            ]
        },
        {
            "minIncome": 35000,
            "maxIncome": 36000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.275
                }
            ]
        },
        {
            "minIncome": 36000,
            "maxIncome": 37000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.282
                }
            ]
        },
        {
            "minIncome": 37000,
            "maxIncome": 38000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.288
                }
            ]
        },
        {
            "minIncome": 38000,
            "maxIncome": 39000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.292
                }
            ]
        },
        {
            "minIncome": 39000,
            "maxIncome": 40000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.297
                }
            ]
        },
        {
            "minIncome": 40000,
            "maxIncome": 41000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.301
                }
            ]
        },
        {
            "minIncome": 41000,
            "maxIncome": 42000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.305
                }
            ]
        },
        {
            "minIncome": 42000,
            "maxIncome": 43000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.305
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.309
                }
            ]
        },
        {
            "minIncome": 43000,
            "maxIncome": 44000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.313
                }
            ]
        },
        {
            "minIncome": 44000,
            "maxIncome": 45000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.316
                }
            ]
        },
        {
            "minIncome": 45000,
            "maxIncome": 46000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.314
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.319
                }
            ]
        },
        {
            "minIncome": 46000,
            "maxIncome": 47000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.309
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.316
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.322
                }
            ]
        },
        {
            "minIncome": 47000,
            "maxIncome": 48000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.318
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.324
                }
            ]
        },
        {
            "minIncome": 48000,
            "maxIncome": 49000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.313
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.32
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.326
                }
            ]
        },
        {
            "minIncome": 49000,
            "maxIncome": 50000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.315
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.322
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.328
                }
            ]
        },
        {
            "minIncome": 50000,
            "maxIncome": 51000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.31
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.317
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.324
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.33
                }
            ]
        },
        {
            "minIncome": 51000,
            "maxIncome": 52000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.305
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.313
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.32
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.327
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.333
                }
            ]
        },
        {
            "minIncome": 52000,
            "maxIncome": 53000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.316
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.323
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.33
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.337
                }
            ]
        },
        {
            "minIncome": 53000,
            "maxIncome": 54000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.312
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.32
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.327
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.335
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.341
                }
            ]
        },
        {
            "minIncome": 54000,
            "maxIncome": 55000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.307
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.316
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.324
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.332
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.339
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.345
                }
            ]
        },
        {
            "minIncome": 55000,
            "maxIncome": 56000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.32
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.329
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.336
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.343
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.35
                }
            ]
        },
        {
            "minIncome": 56000,
            "maxIncome": 57000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.307
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.316
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.324
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.332
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.34
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.347
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.355
                }
            ]
        },
        {
            "minIncome": 57000,
            "maxIncome": 58000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.32
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.328
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.337
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.344
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.352
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.359
                }
            ]
        },
        {
            "minIncome": 58000,
            "maxIncome": 59000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.314
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.324
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.333
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.341
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.355
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.363
                }
            ]
        },
        {
            "minIncome": 59000,
            "maxIncome": 60000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.318
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.328
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.337
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.345
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.353
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.36
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.366
                }
            ]
        },
        {
            "minIncome": 60000,
            "maxIncome": 61000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.321
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.331
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.341
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.349
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.357
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.364
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.371
                }
            ]
        },
        {
            "minIncome": 61000,
            "maxIncome": 62000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.314
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.325
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.335
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.344
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.353
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.368
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.375
                }
            ]
        },
        {
            "minIncome": 62000,
            "maxIncome": 63000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.316
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.328
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.338
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.357
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.365
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.372
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.379
                }
            ]
        },
        {
            "minIncome": 63000,
            "maxIncome": 64000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.305
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.319
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.33
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.341
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.351
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.36
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.368
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.376
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.383
                }
            ]
        },
        {
            "minIncome": 64000,
            "maxIncome": 65000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.307
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.321
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.333
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.344
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.354
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.363
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.372
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.379
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.386
                }
            ]
        },
        {
            "minIncome": 65000,
            "maxIncome": 66000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.323
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.336
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.346
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.356
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.366
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.375
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.383
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.39
                }
            ]
        },
        {
            "minIncome": 66000,
            "maxIncome": 67000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.309
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.324
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.338
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.349
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.36
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.368
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.378
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.386
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.393
                }
            ]
        },
        {
            "minIncome": 67000,
            "maxIncome": 68000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.31
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.325
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.34
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.352
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.362
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.371
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.38
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.389
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.397
                }
            ]
        },
        {
            "minIncome": 68000,
            "maxIncome": 69000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.326
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.341
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.354
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.364
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.375
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.383
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.392
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.4
                }
            ]
        },
        {
            "minIncome": 69000,
            "maxIncome": 70000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.312
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.327
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.342
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.356
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.367
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.377
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.386
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.394
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.403
                }
            ]
        },
        {
            "minIncome": 70000,
            "maxIncome": 71000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.313
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.328
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.343
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.357
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.369
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.379
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.389
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.397
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.405
                }
            ]
        },
        {
            "minIncome": 71000,
            "maxIncome": 72000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.313
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.329
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.344
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.358
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.371
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.382
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.391
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.399
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.407
                }
            ]
        },
        {
            "minIncome": 72000,
            "maxIncome": 73000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.314
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.33
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.345
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.359
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.394
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.403
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.41
                }
            ]
        },
        {
            "minIncome": 73000,
            "maxIncome": 74000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.314
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.331
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.346
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.36
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.405
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.413
                }
            ]
        },
        {
            "minIncome": 74000,
            "maxIncome": 75000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.314
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.331
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.347
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.416
                }
            ]
        },
        {
            "minIncome": 75000,
            "maxIncome": 76000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.314
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.331
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 76000,
            "maxIncome": 77000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.315
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.332
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 77000,
            "maxIncome": 78000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.316
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.332
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 78000,
            "maxIncome": 79000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.316
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.333
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 79000,
            "maxIncome": 80000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.317
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.333
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 80000,
            "maxIncome": 81000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.317
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.333
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 81000,
            "maxIncome": 82000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.318
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 82000,
            "maxIncome": 83000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.319
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 83000,
            "maxIncome": 84000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.319
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 84000,
            "maxIncome": 85000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.319
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 85000,
            "maxIncome": 86000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.304
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.319
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 86000,
            "maxIncome": 87000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.305
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.319
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 87000,
            "maxIncome": 88000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.32
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 88000,
            "maxIncome": 89000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.32
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 89000,
            "maxIncome": 90000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.32
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 90000,
            "maxIncome": 91000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.306
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.321
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 91000,
            "maxIncome": 92000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.307
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.321
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 92000,
            "maxIncome": 93000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.307
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.321
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.334
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 93000,
            "maxIncome": 94000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.307
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.321
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.335
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 94000,
            "maxIncome": 95000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.307
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.321
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.335
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 95000,
            "maxIncome": 96000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.321
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.335
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 96000,
            "maxIncome": 97000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.322
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.335
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 97000,
            "maxIncome": 98000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.322
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.335
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 98000,
            "maxIncome": 99000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.308
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.322
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.336
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.348
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 99000,
            "maxIncome": 100000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.309
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.322
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.336
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.349
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 100000,
            "maxIncome": 101000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.309
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.323
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.336
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.349
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 101000,
            "maxIncome": 102000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.309
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.323
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.336
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.349
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 102000,
            "maxIncome": 103000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.309
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.323
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.336
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.349
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.361
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 103000,
            "maxIncome": 104000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.309
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.323
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.337
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.349
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.362
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.373
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.384
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 104000,
            "maxIncome": 105000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.31
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.323
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.337
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.35
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.362
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.374
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.385
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 105000,
            "maxIncome": 106000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.31
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.324
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.337
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.35
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.362
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.374
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.385
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 106000,
            "maxIncome": 107000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.31
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.324
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.337
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.35
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.362
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.374
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.385
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.395
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 107000,
            "maxIncome": 108000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.324
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.337
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.35
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.363
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.374
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.385
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.396
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 108000,
            "maxIncome": 109000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.325
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.338
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.351
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.363
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.374
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.385
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.396
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 109000,
            "maxIncome": 110000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.311
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.325
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.338
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.351
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.363
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.375
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.385
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.396
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        },
        {
            "minIncome": 110000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.312
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.325
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.338
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.351
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.363
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.375
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.386
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.396
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.406
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.417
                }
            ]
        }
    ],
    "aow-box3": [
        {
            "minIncome": 0,
            "maxIncome": 29000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.204
                }
            ]
        },
        {
            "minIncome": 29000,
            "maxIncome": 30000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.179
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.182
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.185
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.188
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.19
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.193
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.199
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.204
                }
            ]
        },
        {
            "minIncome": 30000,
            "maxIncome": 31000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.186
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.189
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.211
                }
            ]
        },
        {
            "minIncome": 31000,
            "maxIncome": 32000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.192
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.195
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.198
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.201
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.204
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.218
                }
            ]
        },
        {
            "minIncome": 32000,
            "maxIncome": 33000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.197
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.224
                }
            ]
        },
        {
            "minIncome": 33000,
            "maxIncome": 34000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.2
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.228
                }
            ]
        },
        {
            "minIncome": 34000,
            "maxIncome": 35000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.202
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.23
                }
            ]
        },
        {
            "minIncome": 35000,
            "maxIncome": 36000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.203
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.231
                }
            ]
        },
        {
            "minIncome": 36000,
            "maxIncome": 37000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.205
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.233
                }
            ]
        },
        {
            "minIncome": 37000,
            "maxIncome": 38000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.206
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.234
                }
            ]
        },
        {
            "minIncome": 38000,
            "maxIncome": 39000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.207
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.21
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.235
                }
            ]
        },
        {
            "minIncome": 39000,
            "maxIncome": 40000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.236
                }
            ]
        },
        {
            "minIncome": 40000,
            "maxIncome": 41000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.208
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.237
                }
            ]
        },
        {
            "minIncome": 41000,
            "maxIncome": 42000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.209
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.213
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.238
                }
            ]
        },
        {
            "minIncome": 42000,
            "maxIncome": 43000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.211
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.218
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.24
                }
            ]
        },
        {
            "minIncome": 43000,
            "maxIncome": 44000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.212
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.241
                }
            ]
        },
        {
            "minIncome": 44000,
            "maxIncome": 45000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.214
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.243
                }
            ]
        },
        {
            "minIncome": 45000,
            "maxIncome": 46000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.215
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.244
                }
            ]
        },
        {
            "minIncome": 46000,
            "maxIncome": 47000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.216
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.223
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.246
                }
            ]
        },
        {
            "minIncome": 47000,
            "maxIncome": 48000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.217
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.247
                }
            ]
        },
        {
            "minIncome": 48000,
            "maxIncome": 49000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.219
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.249
                }
            ]
        },
        {
            "minIncome": 49000,
            "maxIncome": 50000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.22
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.251
                }
            ]
        },
        {
            "minIncome": 50000,
            "maxIncome": 51000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.221
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.225
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.253
                }
            ]
        },
        {
            "minIncome": 51000,
            "maxIncome": 52000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.222
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.254
                }
            ]
        },
        {
            "minIncome": 52000,
            "maxIncome": 53000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.224
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.256
                }
            ]
        },
        {
            "minIncome": 53000,
            "maxIncome": 54000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.226
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.23
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.258
                }
            ]
        },
        {
            "minIncome": 54000,
            "maxIncome": 55000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.227
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.26
                }
            ]
        },
        {
            "minIncome": 55000,
            "maxIncome": 56000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.228
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.261
                }
            ]
        },
        {
            "minIncome": 56000,
            "maxIncome": 57000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.229
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.263
                }
            ]
        },
        {
            "minIncome": 57000,
            "maxIncome": 58000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.231
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.264
                }
            ]
        },
        {
            "minIncome": 58000,
            "maxIncome": 59000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.265
                }
            ]
        },
        {
            "minIncome": 59000,
            "maxIncome": 60000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.232
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.266
                }
            ]
        },
        {
            "minIncome": 60000,
            "maxIncome": 61000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.267
                }
            ]
        },
        {
            "minIncome": 61000,
            "maxIncome": 62000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.233
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.267
                }
            ]
        },
        {
            "minIncome": 62000,
            "maxIncome": 63000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.268
                }
            ]
        },
        {
            "minIncome": 63000,
            "maxIncome": 64000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.234
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.268
                }
            ]
        },
        {
            "minIncome": 64000,
            "maxIncome": 65000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.269
                }
            ]
        },
        {
            "minIncome": 65000,
            "maxIncome": 66000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.235
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.27
                }
            ]
        },
        {
            "minIncome": 66000,
            "maxIncome": 67000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.236
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.271
                }
            ]
        },
        {
            "minIncome": 67000,
            "maxIncome": 68000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.237
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.272
                }
            ]
        },
        {
            "minIncome": 68000,
            "maxIncome": 69000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.238
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.242
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.273
                }
            ]
        },
        {
            "minIncome": 69000,
            "maxIncome": 70000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.274
                }
            ]
        },
        {
            "minIncome": 70000,
            "maxIncome": 71000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.239
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.275
                }
            ]
        },
        {
            "minIncome": 71000,
            "maxIncome": 72000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.24
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.276
                }
            ]
        },
        {
            "minIncome": 72000,
            "maxIncome": 73000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.241
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.277
                }
            ]
        },
        {
            "minIncome": 73000,
            "maxIncome": 74000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.243
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.247
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.278
                }
            ]
        },
        {
            "minIncome": 74000,
            "maxIncome": 75000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.244
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.28
                }
            ]
        },
        {
            "minIncome": 75000,
            "maxIncome": 76000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.245
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.25
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.282
                }
            ]
        },
        {
            "minIncome": 76000,
            "maxIncome": 77000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.246
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.283
                }
            ]
        },
        {
            "minIncome": 77000,
            "maxIncome": 78000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.248
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.284
                }
            ]
        },
        {
            "minIncome": 78000,
            "maxIncome": 79000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.249
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.286
                }
            ]
        },
        {
            "minIncome": 79000,
            "maxIncome": 80000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.251
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.287
                }
            ]
        },
        {
            "minIncome": 80000,
            "maxIncome": 81000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.252
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.289
                }
            ]
        },
        {
            "minIncome": 81000,
            "maxIncome": 82000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.253
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.29
                }
            ]
        },
        {
            "minIncome": 82000,
            "maxIncome": 83000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.254
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.292
                }
            ]
        },
        {
            "minIncome": 83000,
            "maxIncome": 84000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.255
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.293
                }
            ]
        },
        {
            "minIncome": 84000,
            "maxIncome": 85000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.256
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.294
                }
            ]
        },
        {
            "minIncome": 85000,
            "maxIncome": 86000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.257
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.295
                }
            ]
        },
        {
            "minIncome": 86000,
            "maxIncome": 87000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.296
                }
            ]
        },
        {
            "minIncome": 87000,
            "maxIncome": 88000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.258
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.297
                }
            ]
        },
        {
            "minIncome": 88000,
            "maxIncome": 89000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.259
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.298
                }
            ]
        },
        {
            "minIncome": 89000,
            "maxIncome": 90000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.299
                }
            ]
        },
        {
            "minIncome": 90000,
            "maxIncome": 91000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.26
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.299
                }
            ]
        },
        {
            "minIncome": 91000,
            "maxIncome": 92000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.299
                }
            ]
        },
        {
            "minIncome": 92000,
            "maxIncome": 93000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.3
                }
            ]
        },
        {
            "minIncome": 93000,
            "maxIncome": 94000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.261
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.3
                }
            ]
        },
        {
            "minIncome": 94000,
            "maxIncome": 95000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.301
                }
            ]
        },
        {
            "minIncome": 95000,
            "maxIncome": 96000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.301
                }
            ]
        },
        {
            "minIncome": 96000,
            "maxIncome": 97000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.262
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.301
                }
            ]
        },
        {
            "minIncome": 97000,
            "maxIncome": 98000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.302
                }
            ]
        },
        {
            "minIncome": 98000,
            "maxIncome": 99000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.302
                }
            ]
        },
        {
            "minIncome": 99000,
            "maxIncome": 100000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.263
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.272
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.302
                }
            ]
        },
        {
            "minIncome": 100000,
            "maxIncome": 101000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.268
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.303
                }
            ]
        },
        {
            "minIncome": 101000,
            "maxIncome": 102000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.281
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.303
                }
            ]
        },
        {
            "minIncome": 102000,
            "maxIncome": 103000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.264
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.273
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.277
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.285
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.295
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.303
                }
            ]
        },
        {
            "minIncome": 103000,
            "maxIncome": 104000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.269
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.289
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.292
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.304
                }
            ]
        },
        {
            "minIncome": 104000,
            "maxIncome": 105000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.282
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.304
                }
            ]
        },
        {
            "minIncome": 105000,
            "maxIncome": 106000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.265
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.274
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.278
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.296
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.304
                }
            ]
        },
        {
            "minIncome": 106000,
            "maxIncome": 107000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.27
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.286
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.293
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.299
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.305
                }
            ]
        },
        {
            "minIncome": 107000,
            "maxIncome": 108000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.29
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.302
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.305
                }
            ]
        },
        {
            "minIncome": 108000,
            "maxIncome": 109000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.275
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.279
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.305
                }
            ]
        },
        {
            "minIncome": 109000,
            "maxIncome": 110000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.266
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.283
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.287
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.297
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.3
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.306
                }
            ]
        },
        {
            "minIncome": 110000,
            "interestRanges": [
                {
                    "minInterestRate": 0,
                    "maxInterestRate": 0.015,
                    "value": 0.267
                },
                {
                    "minInterestRate": 0.01501,
                    "maxInterestRate": 0.02,
                    "value": 0.271
                },
                {
                    "minInterestRate": 0.02001,
                    "maxInterestRate": 0.025,
                    "value": 0.276
                },
                {
                    "minInterestRate": 0.02501,
                    "maxInterestRate": 0.03,
                    "value": 0.28
                },
                {
                    "minInterestRate": 0.03001,
                    "maxInterestRate": 0.035,
                    "value": 0.284
                },
                {
                    "minInterestRate": 0.03501,
                    "maxInterestRate": 0.04,
                    "value": 0.288
                },
                {
                    "minInterestRate": 0.04001,
                    "maxInterestRate": 0.045,
                    "value": 0.291
                },
                {
                    "minInterestRate": 0.04501,
                    "maxInterestRate": 0.05,
                    "value": 0.294
                },
                {
                    "minInterestRate": 0.05001,
                    "maxInterestRate": 0.055,
                    "value": 0.298
                },
                {
                    "minInterestRate": 0.05501,
                    "maxInterestRate": 0.06,
                    "value": 0.301
                },
                {
                    "minInterestRate": 0.06001,
                    "maxInterestRate": 0.065,
                    "value": 0.303
                },
                {
                    "minInterestRate": 0.06501,
                    "value": 0.306
                }
            ]
        }
    ]
};
exports.DEFAULT_INTEREST_RATE = 4.13;
exports.DEFAULT_FIXED_INTEREST_YEARS = 10;
const DEFAULT_TERM_MONTHS = 360;
const SECOND_INCOME_FACTOR = 1;
const FICTIVE_TEST_INTEREST_RATE = 0.05;
const FICTIVE_TEST_INTEREST_THRESHOLD_MONTHS = 120;
const SINGLE_BUYER_EXTRA_LOAN = 17000;
const SINGLE_BUYER_INCOME_THRESHOLD = 30000;
const NHG_COST_LIMIT_2026 = 470000;
const NHG_COST_LIMIT_WITH_EBV_2026 = 498200;
const loanLinkWoonquotes2026 = woonquotes2026;
function roundTo(value, step) {
    return Math.round(value / step) * step;
}
function annuityFactor(annualInterestRate, months = DEFAULT_TERM_MONTHS) {
    const monthlyRate = annualInterestRate / 12;
    if (monthlyRate <= 0)
        return 1 / months;
    return monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
}
function normalizeInterestRate(rate) {
    return rate > 1 ? rate / 100 : rate;
}
function getLoanLinkToetsrente(interestRate, fixedInterestMonths = FICTIVE_TEST_INTEREST_THRESHOLD_MONTHS) {
    const normalizedRate = normalizeInterestRate(interestRate);
    return fixedInterestMonths < FICTIVE_TEST_INTEREST_THRESHOLD_MONTHS && FICTIVE_TEST_INTEREST_RATE > normalizedRate
        ? FICTIVE_TEST_INTEREST_RATE
        : normalizedRate;
}
function getWoonquote(toetsinkomen, toetsrente, box1 = true, aow = false) {
    if (!Number.isFinite(toetsinkomen) || !Number.isFinite(toetsrente))
        return 0;
    const key = `${aow ? 'aow' : 'regular'}${box1 ? '' : '-box3'}`;
    const incomeRange = loanLinkWoonquotes2026[key].find((quote) => {
        if (toetsinkomen < quote.minIncome)
            return false;
        return quote.maxIncome ? toetsinkomen < quote.maxIncome : true;
    });
    const interestRange = incomeRange?.interestRanges.find((range) => {
        if (toetsrente < range.minInterestRate)
            return false;
        if (!range.maxInterestRate)
            return true;
        const diff = toetsrente * 1000000 - range.maxInterestRate * 1000000;
        return toetsrente <= range.maxInterestRate || diff < 10;
    });
    return interestRange?.value ?? 0;
}
function getIndicativeEnergyLabelBonus(label) {
    const loanLinkLabel = toLoanLinkEnergyLabel(label);
    if (!loanLinkLabel)
        return 0;
    const values2026 = {
        '14 A++++ (EP garantie)': 40000,
        '11 A++++': 30000,
        '10 A+++': 25000,
        '01 A++': 20000,
        '02 A+': 20000,
        '03 A': 10000,
        '04 B': 10000,
        '05 C': 5000,
        '06 D': 5000,
        '07 E': 0,
        '08 F': 0,
        '09 G': 0,
    };
    return values2026[loanLinkLabel] ?? 0;
}
function toLoanLinkEnergyLabel(label) {
    switch (label) {
        case 'label_a4_plus':
            return '11 A++++';
        case 'label_a3':
            return '10 A+++';
        case 'label_a2':
            return '01 A++';
        case 'label_a1':
            // A+ valt officieel (NIBUD/overheidsregeling 2026) in dezelfde categorie
            // als A++: € 20.000 extra leenruimte.
            return '02 A+';
        case 'label_a':
            return '03 A';
        case 'label_b_c':
            return '05 C';
        case 'label_d_lager':
            return '07 E';
        default:
            return null;
    }
}
function calculateAffordability(input) {
    const primaryIncome = Math.max(0, input.primaryIncome ?? 0);
    const partnerIncome = Math.max(0, input.partnerIncome ?? 0);
    const highestIncome = Math.max(primaryIncome, partnerIncome);
    const lowestIncome = Math.min(primaryIncome, partnerIncome);
    const totalIncome = primaryIncome + partnerIncome;
    const woonquoteIncome = highestIncome + lowestIncome * SECOND_INCOME_FACTOR;
    const targetPrice = input.targetPrice && input.targetPrice > 0 ? input.targetPrice : null;
    const monthlyObligations = Math.max(0, input.monthlyObligations ?? 0);
    const assumedInterestRate = input.interestRate ?? exports.DEFAULT_INTEREST_RATE;
    const toetsrente = getLoanLinkToetsrente(assumedInterestRate);
    const woonquotePercentage = getWoonquote(woonquoteIncome, toetsrente, true, false);
    const allowedMonthlyHousingCost = Math.max(0, (totalIncome / 12) * woonquotePercentage - monthlyObligations);
    const factor = annuityFactor(toetsrente);
    const baseMaxLoan = allowedMonthlyHousingCost > 0 ? allowedMonthlyHousingCost / factor : 0;
    const monthlyObligationsLoanImpact = monthlyObligations > 0 ? roundTo(monthlyObligations / factor, 1000) : 0;
    const energyLabelBonus = getIndicativeEnergyLabelBonus(input.energyLabel);
    const isSingleBuyer = input.isSingleBuyer ?? partnerIncome <= 0;
    const singleBuyerBonus = isSingleBuyer && totalIncome > SINGLE_BUYER_INCOME_THRESHOLD ? SINGLE_BUYER_EXTRA_LOAN : 0;
    const roughMaxLoan = Math.max(0, roundTo(baseMaxLoan + energyLabelBonus + singleBuyerBonus, 1000));
    const estimatedGrossMonthlyPayment = Math.round(roughMaxLoan * factor);
    const ltiRatio = totalIncome > 0 ? Math.round((roughMaxLoan / totalIncome) * 10) / 10 : null;
    const methodNotes = [
        `Berekening: inkomensnormen 2026, toetsrente ${formatPercentage(toetsrente)}, ${exports.DEFAULT_FIXED_INTEREST_YEARS} jaar rentevast en 30 jaar annuïtair.`,
        'Partnerinkomen telt mee bij de bepaling van de leencapaciteit.',
        'Maandelijkse verplichtingen verlagen direct de ruimte voor woonlasten.',
        singleBuyerBonus > 0 ? `Alleenstaandencorrectie meegenomen: ${formatMoneyInternal(singleBuyerBonus)} extra leenruimte.` : 'Geen alleenstaandencorrectie meegenomen.',
        energyLabelBonus > 0 ? `Energielabelruimte meegenomen: ${formatMoneyInternal(energyLabelBonus)}.` : 'Geen energielabelruimte meegenomen.',
    ];
    if (!totalIncome) {
        return {
            tone: 'neutral',
            title: 'Nog te weinig gegevens voor een eerste inschatting',
            lead: 'Zonder inkomensindicatie kunnen we nog niet goed zeggen wat ongeveer haalbaar is.',
            detail: 'Dat is niet erg. We nemen dit mee als open punt voor het gesprek met je hypotheekadviseur.',
            metric: 'Open punt',
            roughMaxLoan: 0,
            totalIncome,
            allowedMonthlyHousingCost: 0,
            estimatedGrossMonthlyPayment: 0,
            woonquotePercentage,
            assumedInterestRate,
            monthlyObligations,
            monthlyObligationsLoanImpact,
            energyLabelBonus,
            singleBuyerBonus,
            nhgSignal: 'Nog niet te bepalen',
            ltiRatio,
            score: 42,
            benchmark: 'Vul inkomen in om te vergelijken met gangbare 2026-calculators.',
            methodNotes,
        };
    }
    const nhgSignal = roughMaxLoan <= NHG_COST_LIMIT_2026
        ? 'Lijkt mogelijk binnen de NHG-grens 2026 te vallen. De adviseur controleert woningwaarde, kosten en voorwaarden.'
        : roughMaxLoan <= NHG_COST_LIMIT_WITH_EBV_2026
            ? 'Mogelijk rond de NHG-grens met energiebesparende voorzieningen; adviseur moet dit exact toetsen.'
            : 'Waarschijnlijk boven de NHG-grens 2026; rente-opslag en risico-opslag worden belangrijker.';
    const benchmark = totalIncome >= 55000 && totalIncome <= 65000 && assumedInterestRate >= 3.75 && assumedInterestRate <= 4.25
        ? 'IJkpunt: dit gebruikt 2026-inkomensnormen voor een eerste inschatting. De adviseur toetst later met dossiergegevens, actuele rente en acceptatiebeleid.'
        : 'IJkpunt: dit is een eerste berekening voor de intake; de definitieve acceptatie blijft aan adviseur en geldverstrekker.';
    if (!targetPrice) {
        return {
            tone: 'good',
            title: 'Eerste hypotheekindicatie',
            lead: 'Op basis van je gegevens lijkt een eerste hypotheekindicatie rond ' + formatMoneyInternal(roughMaxLoan) + ' haalbaar.',
            detail: 'Dit is een oriëntatiebedrag. Rente, verplichtingen, eigen geld, energielabel, BKR en persoonlijke situatie kunnen dit bedrag veranderen.',
            metric: 'Richting',
            roughMaxLoan,
            totalIncome,
            allowedMonthlyHousingCost,
            estimatedGrossMonthlyPayment,
            woonquotePercentage,
            assumedInterestRate,
            monthlyObligations,
            monthlyObligationsLoanImpact,
            energyLabelBonus,
            singleBuyerBonus,
            nhgSignal,
            ltiRatio,
            score: 76,
            benchmark,
            methodNotes,
        };
    }
    const difference = roughMaxLoan - targetPrice;
    if (difference >= 25000) {
        return {
            tone: 'good',
            title: 'Voorlopige haalbaarheid',
            lead: 'De richtprijs lijkt onder deze eerste indicatie te liggen. Dat geeft ruimte, maar nog geen zekerheid.',
            detail: 'De adviseur controleert later de volledige dossierberekening, actuele rente, eigen geld en documenten.',
            metric: 'Ruimte',
            roughMaxLoan,
            totalIncome,
            allowedMonthlyHousingCost,
            estimatedGrossMonthlyPayment,
            woonquotePercentage,
            assumedInterestRate,
            monthlyObligations,
            monthlyObligationsLoanImpact,
            energyLabelBonus,
            singleBuyerBonus,
            nhgSignal,
            ltiRatio,
            score: 85,
            benchmark,
            methodNotes,
        };
    }
    if (difference >= -25000) {
        return {
            tone: 'watch',
            title: 'Voorlopige haalbaarheid',
            lead: 'Dit lijkt mogelijk haalbaar, maar de marge is krap.',
            detail: 'Kleine verschillen in rente, eigen geld of verplichtingen kunnen dan veel uitmaken. Dit is precies iets voor het adviesgesprek.',
            metric: 'Krap',
            roughMaxLoan,
            totalIncome,
            allowedMonthlyHousingCost,
            estimatedGrossMonthlyPayment,
            woonquotePercentage,
            assumedInterestRate,
            monthlyObligations,
            monthlyObligationsLoanImpact,
            energyLabelBonus,
            singleBuyerBonus,
            nhgSignal,
            ltiRatio,
            score: 66,
            benchmark,
            methodNotes,
        };
    }
    return {
        tone: 'warning',
        title: 'Aandachtspunt',
        lead: 'De richtprijs lijkt boven deze eerste indicatie te zitten.',
        detail: 'Dat betekent niet dat het onmogelijk is. Eigen geld, partnerinkomen, lagere verplichtingen of een andere woning kunnen verschil maken.',
        metric: 'Bespreken',
        roughMaxLoan,
        totalIncome,
        allowedMonthlyHousingCost,
        estimatedGrossMonthlyPayment,
        woonquotePercentage,
        assumedInterestRate,
        monthlyObligations,
        monthlyObligationsLoanImpact,
        energyLabelBonus,
        singleBuyerBonus,
        nhgSignal,
        ltiRatio,
        score: 48,
        benchmark,
        methodNotes,
    };
}
function formatMoneyInternal(value) {
    return new Intl.NumberFormat('nl-NL', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
    }).format(value);
}
function formatPercentage(value) {
    return new Intl.NumberFormat('nl-NL', {
        style: 'percent',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
}

window.WoonStartRules={calculateAffordability:exports.calculateAffordability,sourceHash:"86b4382dfb5631561739bc2111e7403dae815d2d1333153c9c55bf5c80b8ee83"};})();
