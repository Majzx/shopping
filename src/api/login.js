import request from '@/utils/request'

// 此处用于存放所有登录相关的接口请求
// 1.获取图形验证码
export const getPicCode = () => {
  return request.get('/captcha/image', {
    headers: {
      platform: 'H5'
    }
  })
}

// 2.获取短信验证码
export const getMsgCode = (captchaCode, captchaKey, mobile) => {
  return request.post('/captcha/sendSmsCaptcha', {
    form: {
      captchaCode,
      captchaKey,
      mobile
    }
  }, {
    platform: 'H5'
  })
}

// 3.登录接口
export const codeLogin = (mobile, smsCode) => {
  return request.post('/passport/login', {
    form: {
      isParty: false,
      partyData: {},
      mobile,
      smsCode
    }
  }, {
    platform: 'H5' // 现在的要传请求头
  })
}
