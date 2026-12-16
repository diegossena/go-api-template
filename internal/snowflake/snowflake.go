package snowflake

import (
	"net"
	"sync/atomic"
	"time"
)

const epoch uint64 = 1577836800000
const maxSequence uint64 = (1 << 10) - 1

var node uint64 = 0
var state uint64 = 0 // (timestamp << 10) | sequence

func NodeIP(ip net.IP) {
	node = uint64((ip[2] & 3) | ip[3])
}

func GetUniqueID() uint64 {
	for {
		timestamp := uint64(time.Now().UnixMilli()) - epoch
		sequence := uint64(0)

		oldState := atomic.LoadUint64(&state)
		oldTimestamp := oldState >> 10
		oldSequence := oldState & maxSequence

		if timestamp <= oldTimestamp {
			timestamp = oldTimestamp
			sequence = (oldSequence + 1) & maxSequence
			if sequence == 0 {
				// waitForNextMillis
				for timestamp <= oldTimestamp {
					time.Sleep(100 * time.Microsecond)
					timestamp = uint64(time.Now().UnixMilli()) - epoch
				}
			}
		}
		newState := (timestamp << 10) | sequence
		if atomic.CompareAndSwapUint64(&state, oldState, newState) {
			return timestamp<<22 | (node << 10) | sequence
		}
	}
}
