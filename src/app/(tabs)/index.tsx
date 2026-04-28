
import useRequest, { UseCasesAliases } from '@/src/api';
import { Pressable, Text, View } from 'react-native';

const CallInfo = ({ onPress, callKey, data }: {
    onPress: () => Promise<any>
    callKey: string,
    data: object | undefined
}) => {
    return <Pressable onPress={onPress}>
        <View style={{ paddingHorizontal: 16, paddingVertical: 8, gap: 2 }}>
            <Text>
                {callKey}
            </Text>
            <Text>
                {JSON.stringify(data)}
            </Text>
        </View>
    </Pressable>
}

function Index() {
    const postEmail = useRequest({
        key: UseCasesAliases.POST_AUTH_EMAIL_OTP,
    });
    const postEmailCode = useRequest({
        key: UseCasesAliases.POST_AUTH_EMAIL_OTP_CODE,
    });

    const postSms = useRequest({
        key: UseCasesAliases.POST_AUTH_SMS_OTP,
    });

    const postSmsCode = useRequest({
        key: UseCasesAliases.POST_AUTH_SMS_OTP_CODE,
    });

    return <View style={{ backgroundColor: 'white', flex: 1 }}>
        <CallInfo
            onPress={() => postEmail.trigger({ body: { email: 'nico@test.com' } })}
            callKey={UseCasesAliases.POST_AUTH_EMAIL_OTP}
            data={postEmail.data}
        />
        <CallInfo
            onPress={() => postEmailCode.trigger({ body: { email: 'nico@test.com', code: '123456' } })}
            callKey={UseCasesAliases.POST_AUTH_EMAIL_OTP_CODE}
            data={postEmailCode.data}
        />
        <CallInfo
            onPress={() => postSms.trigger({ body: { phoneNumber: '0644255526' } })}
            callKey={UseCasesAliases.POST_AUTH_SMS_OTP}
            data={postSms.data}
        />
        <CallInfo
            onPress={() => postSmsCode.trigger({ body: { phoneNumber: '0644255526', code: '123456' } })}
            callKey={UseCasesAliases.POST_AUTH_SMS_OTP_CODE}
            data={postSmsCode.data}
        />
    </View>
}

export default Index
